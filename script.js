// ============================================
// SkyFetch - Weather Dashboard
// Part 4: localStorage, Recent Searches & Deployment
// ============================================

// Constructor function for WeatherApp
function WeatherApp(apiKey) {
    this.apiKey = apiKey;
    this.apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    this.forecastUrl = 'https://api.openweathermap.org/data/2.5/forecast';
    
    // DOM References
    this.searchBtn = document.getElementById('search-btn');
    this.cityInput = document.getElementById('city-input');
    this.weatherDisplay = document.getElementById('weather-display');
    this.forecastDisplay = document.getElementById('forecast-display');
    this.recentSearchesSection = document.getElementById('recent-searches-section');
    this.recentSearchesContainer = document.getElementById('recent-searches-container');
    this.clearHistoryBtn = document.getElementById('clear-history-btn');
    
    // Recent Searches Properties
    this.recentSearches = [];
    this.maxRecentSearches = 5;
    
    // Initialize the app
    this.init();
}

// ============================================
// INITIALIZATION METHOD
// ============================================

WeatherApp.prototype.init = function() {
    // Set up event listeners
    this.searchBtn.addEventListener('click', this.handleSearch.bind(this));
    this.cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            this.handleSearch();
        }
    }.bind(this));
    
    // Clear history button listener
    this.clearHistoryBtn.addEventListener('click', this.clearHistory.bind(this));
    
    // Load recent searches from localStorage
    this.loadRecentSearches();
    
    // Load last searched city
    this.loadLastCity();
};

// ============================================
// LOCALSTORAGE METHODS
// ============================================

/**
 * Load recent searches from localStorage
 */
WeatherApp.prototype.loadRecentSearches = function() {
    const saved = localStorage.getItem('recentSearches');
    
    if (saved) {
        this.recentSearches = JSON.parse(saved);
    }
    
    this.displayRecentSearches();
};

/**
 * Save a new search to recent searches
 */
WeatherApp.prototype.saveRecentSearch = function(city) {
    // Convert to title case for consistency
    const cityName = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    
    // Remove if already exists (to avoid duplicates and move to front)
    const index = this.recentSearches.indexOf(cityName);
    if (index > -1) {
        this.recentSearches.splice(index, 1);
    }
    
    // Add to the beginning of the array
    this.recentSearches.unshift(cityName);
    
    // Keep only the last 5 searches
    if (this.recentSearches.length > this.maxRecentSearches) {
        this.recentSearches.pop();
    }
    
    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
    
    // Update display
    this.displayRecentSearches();
};

/**
 * Display recent searches as clickable buttons
 */
WeatherApp.prototype.displayRecentSearches = function() {
    // Clear existing buttons
    this.recentSearchesContainer.innerHTML = '';
    
    // If no recent searches, hide the section
    if (this.recentSearches.length === 0) {
        this.recentSearchesSection.classList.add('hidden');
        return;
    }
    
    // Show the section
    this.recentSearchesSection.classList.remove('hidden');
    
    // Create a button for each recent search
    this.recentSearches.forEach(function(city) {
        const btn = document.createElement('button');
        btn.className = 'recent-search-btn';
        btn.textContent = city;
        
        // Add click handler
        btn.addEventListener('click', function() {
            this.cityInput.value = city;
            this.getWeather(city);
        }.bind(this));
        
        this.recentSearchesContainer.appendChild(btn);
    }.bind(this));
};

/**
 * Load the last searched city and fetch its weather
 */
WeatherApp.prototype.loadLastCity = function() {
    const lastCity = localStorage.getItem('lastCity');
    
    if (lastCity) {
        this.getWeather(lastCity);
    }
};

/**
 * Clear all recent searches
 */
WeatherApp.prototype.clearHistory = function() {
    if (confirm('Are you sure you want to clear all recent searches?')) {
        this.recentSearches = [];
        localStorage.removeItem('recentSearches');
        this.displayRecentSearches();
    }
};

// ============================================
// SEARCH AND WEATHER METHODS
// ============================================

/**
 * Handle search button click
 */
WeatherApp.prototype.handleSearch = function() {
    const city = this.cityInput.value.trim();
    
    if (!city) {
        this.showError('Please enter a city name');
        return;
    }
    
    this.getWeather(city);
};

/**
 * Fetch weather data for a city
 */
WeatherApp.prototype.getWeather = async function(city) {
    this.showLoading();
    this.searchBtn.disabled = true;
    this.searchBtn.textContent = 'Searching...';
    
    const currentUrl = `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`;
    
    try {
        // Fetch current weather and forecast in parallel
        const [currentWeather, forecastData] = await Promise.all([
            axios.get(currentUrl),
            this.getForecast(city)
        ]);
        
        this.displayWeather(currentWeather.data);
        this.displayForecast(forecastData);
        
        // Save to recent searches
        this.saveRecentSearch(city);
        
        // Save as last searched city
        localStorage.setItem('lastCity', city);
        
        // Clear input
        this.cityInput.value = '';
        
    } catch (error) {
        console.error('Error:', error);
        if (error.response && error.response.status === 404) {
            this.showError('City not found. Please check spelling and try again.');
        } else {
            this.showError('Something went wrong. Please try again later.');
        }
    } finally {
        this.searchBtn.disabled = false;
        this.searchBtn.textContent = 'Search';
    }
};

/**
 * Fetch 5-day forecast
 */
WeatherApp.prototype.getForecast = async function(city) {
    const forecastUrl = `${this.forecastUrl}?q=${city}&appid=${this.apiKey}&units=metric`;
    
    try {
        const response = await axios.get(forecastUrl);
        return response.data;
    } catch (error) {
        console.error('Forecast error:', error);
        return null;
    }
};

// ============================================
// DISPLAY METHODS
// ============================================

/**
 * Display current weather information
 */
WeatherApp.prototype.displayWeather = function(data) {
    const { name, sys, main, weather, wind, clouds } = data;
    
    const weatherHTML = `
        <div class="current-weather">
            <div class="weather-header">
                <div>
                    <h2 class="city-name">${name}, ${sys.country}</h2>
                </div>
                <img src="https://openweathermap.org/img/wn/${weather[0].icon}@4x.png" alt="weather" class="weather-icon">
            </div>
            
            <div class="temperature">
                ${Math.round(main.temp)}<span class="temp-unit">°C</span>
            </div>
            
            <p class="description">${weather[0].description}</p>
            
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">Feels Like</div>
                    <div class="detail-value">${Math.round(main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Humidity</div>
                    <div class="detail-value">${main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Pressure</div>
                    <div class="detail-value">${main.pressure} mb</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Wind Speed</div>
                    <div class="detail-value">${wind.speed} m/s</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Cloudiness</div>
                    <div class="detail-value">${clouds.all}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">High</div>
                    <div class="detail-value">${Math.round(main.temp_max)}°C</div>
                </div>
            </div>
        </div>
    `;
    
    this.weatherDisplay.innerHTML = weatherHTML;
};

/**
 * Display 5-day forecast
 */
WeatherApp.prototype.displayForecast = function(data) {
    if (!data || !data.list) {
        this.forecastDisplay.innerHTML = '';
        return;
    }
    
    // Get forecast for every 8th item (24 hours apart) for next 5 days
    const dailyForecasts = [];
    const seenDates = new Set();
    
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        
        // Take one forecast per day (at noon)
        if (!seenDates.has(date)) {
            seenDates.add(date);
            dailyForecasts.push(item);
        }
    });
    
    // Take only next 5 days (excluding today)
    const nextFiveDays = dailyForecasts.slice(1, 6);
    
    let forecastHTML = '<h3 class="forecast-title">📅 5-Day Forecast</h3><div class="forecast-grid">';
    
    nextFiveDays.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const temp = Math.round(item.main.temp);
        const icon = item.weather[0].icon;
        const description = item.weather[0].description;
        
        forecastHTML += `
            <div class="forecast-card">
                <div class="forecast-date-day">${day}</div>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather" class="forecast-icon">
                <div class="forecast-temp">${temp}°C</div>
                <div class="forecast-description">${description}</div>
            </div>
        `;
    });
    
    forecastHTML += '</div>';
    this.forecastDisplay.innerHTML = forecastHTML;
};

// ============================================
// UI STATE METHODS
// ============================================

/**
 * Show loading state
 */
WeatherApp.prototype.showLoading = function() {
    this.weatherDisplay.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p class="loading-text">Fetching weather data...</p>
        </div>
    `;
    this.forecastDisplay.innerHTML = '';
};

/**
 * Show error message
 */
WeatherApp.prototype.showError = function(message) {
    this.weatherDisplay.innerHTML = `
        <div class="error-message">
            <span class="error-icon">⚠️</span>
            <span>${message}</span>
        </div>
    `;
    this.forecastDisplay.innerHTML = '';
};

/**
 * Show welcome message
 */
WeatherApp.prototype.showWelcome = function() {
    this.weatherDisplay.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-emoji">🌍</div>
            <h2>Welcome to SkyFetch</h2>
            <p>Search for a city to get started</p>
            <p class="examples">Try: London, Paris, Tokyo, New York, Sydney</p>
        </div>
    `;
    this.forecastDisplay.innerHTML = '';
};

// ============================================
// INITIALIZE THE APP
// ============================================

// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
// Get your free API key at: https://openweathermap.org/api
const app = new WeatherApp('4d8e6e7c3f8a5b2e1c9d4f7a2b5e1c8d');
