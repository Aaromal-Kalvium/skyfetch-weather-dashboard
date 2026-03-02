// WeatherApp - Part 3 OOP Refactor with 5-day forecast
function WeatherApp() {
    this.API_KEY = '34db839dd0fc6f30ab10c475a129870b';
    this.CURRENT_URL = 'https://api.openweathermap.org/data/2.5/weather';
    this.FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

    // DOM references
    this.cityInput = document.getElementById('city-input');
    this.searchBtn = document.getElementById('search-btn');
    this.weatherDisplay = document.getElementById('weather-display');
    this.errorMessage = document.getElementById('error-message');
}

// Initialize app and event listeners
WeatherApp.prototype.init = function() {
    document.getElementById('search-form').addEventListener('submit', this.handleSearch.bind(this));
    this.searchBtn.addEventListener('click', this.handleSearch.bind(this));
    this.showWelcome();
    // Load a default city on start
    this.getWeather('London');
};

WeatherApp.prototype.showWelcome = function() {
    this.errorMessage.textContent = '';
    this.weatherDisplay.innerHTML = `
        <div class="weather-info">
            <h2 class="city-name">Welcome to SkyFetch</h2>
            <p class="description">Search a city to see current weather and a 5-day forecast.</p>
        </div>
    `;
};

WeatherApp.prototype.showLoading = function() {
    this.errorMessage.textContent = '';
    this.searchBtn.disabled = true;
    this.weatherDisplay.innerHTML = `
        <div class="spinner" aria-hidden="true"></div>
        <p class="loading">Fetching weather...</p>
    `;
};

WeatherApp.prototype.hideLoading = function() {
    this.searchBtn.disabled = false;
};

WeatherApp.prototype.showError = function(msg) {
    this.weatherDisplay.innerHTML = '';
    this.errorMessage.textContent = msg;
};

WeatherApp.prototype.handleSearch = function(e) {
    if (e) e.preventDefault();
    const city = this.cityInput.value.trim();
    if (!city) {
        this.showError('Please enter a city name.');
        return;
    }
    this.getWeather(city);
    this.cityInput.value = '';
};

WeatherApp.prototype.getWeather = async function(city) {
    if (!city || !city.trim()) {
        this.showError('Please enter a city name.');
        return;
    }

    const currentUrl = `${this.CURRENT_URL}?q=${encodeURIComponent(city)}&appid=${this.API_KEY}&units=metric`;
    const forecastUrl = `${this.FORECAST_URL}?q=${encodeURIComponent(city)}&appid=${this.API_KEY}&units=metric`;

    try {
        this.showLoading();
        const [currentRes, forecastRes] = await Promise.all([
            axios.get(currentUrl),
            axios.get(forecastUrl)
        ]);

        this.displayWeather(currentRes.data);
        const daily = this.processForecastData(forecastRes.data);
        this.displayForecast(daily);
        this.errorMessage.textContent = '';
    } catch (err) {
        console.error('Error fetching weather:', err);
        if (err.response && err.response.status === 404) {
            this.showError('City not found. Please check the name and try again.');
        } else {
            this.showError('Could not fetch weather data. Please try again later.');
        }
    } finally {
        this.hideLoading();
        this.cityInput.focus();
    }
};

// Extract one forecast per day (prefer noon). Returns array of up to 5 items.
WeatherApp.prototype.processForecastData = function(forecastData) {
    if (!forecastData || !forecastData.list) return [];
    const list = forecastData.list;

    // Prefer items at 12:00:00
    const noonItems = list.filter(item => item.dt_txt && item.dt_txt.includes('12:00:00'));
    let daily;
    if (noonItems.length >= 5) {
        daily = noonItems.slice(0, 5);
    } else {
        // Fallback: pick first occurrence for each distinct date
        const byDate = {};
        for (const item of list) {
            const date = item.dt_txt.split(' ')[0];
            if (!byDate[date]) byDate[date] = item;
        }
        daily = Object.values(byDate).slice(0, 5);
    }

    // Map to simplified objects
    return daily.map(item => {
        const dateObj = new Date(item.dt_txt);
        const dayName = dateObj.toLocaleDateString(undefined, { weekday: 'short' });
        return {
            date: item.dt_txt,
            day: dayName,
            temp: Math.round(item.main.temp),
            description: item.weather[0].description,
            icon: item.weather[0].icon,
            iconUrl: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
        };
    });
};

WeatherApp.prototype.displayWeather = function(data) {
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
        <div id="forecast-container" class="forecast-section"></div>
    `;

    this.weatherDisplay.innerHTML = weatherHTML;
};

WeatherApp.prototype.displayForecast = function(forecasts) {
    const container = document.getElementById('forecast-container');
    if (!container) return;

    if (!forecasts || forecasts.length === 0) {
        container.innerHTML = '<p class="loading">No forecast data available.</p>';
        return;
    }

    let html = '<h3>5-Day Forecast</h3>';
    html += '<div class="forecast-grid">';

    forecasts.forEach(f => {
        html += `
            <div class="forecast-card">
                <div class="forecast-day">${f.day}</div>
                <img src="${f.iconUrl}" alt="${f.description}" class="forecast-icon">
                <div class="forecast-temp">${f.temp}°C</div>
                <div class="forecast-desc">${f.description}</div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
};

// Create instance and initialize
const app = new WeatherApp();
app.init();
