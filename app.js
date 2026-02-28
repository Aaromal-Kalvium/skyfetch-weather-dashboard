// Your OpenWeatherMap API Key
const API_KEY = '34db839dd0fc6f30ab10c475a129870b'; // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherDisplay = document.getElementById('weather-display');
const errorMessage = document.getElementById('error-message');

function showLoading() {
    errorMessage.textContent = '';
    searchBtn.disabled = true;
    weatherDisplay.innerHTML = `
        <div class="spinner" aria-hidden="true"></div>
        <p class="loading">Fetching weather...</p>
    `;
}

function hideLoading() {
    searchBtn.disabled = false;
}

function showError(msg) {
    weatherDisplay.innerHTML = '';
    errorMessage.textContent = msg;
}

function displayWeather(data) {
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
    `;

    errorMessage.textContent = '';
    weatherDisplay.innerHTML = weatherHTML;
}

async function getWeather(city) {
    if (!city || !city.trim()) {
        showError('Please enter a city name.');
        return;
    }

    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {
        showLoading();
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (err) {
        console.error('Error fetching weather:', err);
        if (err.response && err.response.status === 404) {
            showError('City not found. Please check the name and try again.');
        } else {
            showError('Could not fetch weather data. Please try again later.');
        }
    } finally {
        hideLoading();
        cityInput.focus();
    }
}

function handleSearch(e) {
    if (e) e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name.');
        return;
    }
    getWeather(city);
    cityInput.value = '';
}

// Event listeners
document.getElementById('search-form').addEventListener('submit', handleSearch);
searchBtn.addEventListener('click', handleSearch);

// Initial load - show London by default
getWeather('London');