# 🌤️ SkyFetch - Weather Dashboard

A beautiful, interactive weather dashboard that provides real-time weather data and 5-day forecasts for any city in the world.

## ✨ Features

- 🔍 **Search weather** for any city worldwide
- 🌡️ **Current temperature**, weather conditions, and icon
- 📊 **5-day weather forecast** with daily predictions
- 💾 **Recent searches saved** locally in browser
- 🔄 **Auto-loads last searched city** when you return
- 📱 **Fully responsive design** - works on desktop, tablet, and mobile
- ⚡ **Fast and efficient** API calls with Promise.all()
- 🎨 **Beautiful animations** and smooth transitions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, Animations, and Gradients
- **JavaScript (ES6+)** - Modern JavaScript features
- **Axios** - HTTP client for API calls
- **OpenWeatherMap API** - Weather data provider
- **localStorage** - Browser storage for data persistence

## 🎯 Key Concepts Demonstrated

- ✅ **Prototypal Inheritance** - OOP with constructor functions
- ✅ **Async/Await** - Modern asynchronous programming
- ✅ **Promises & Promise.all()** - Concurrent API calls
- ✅ **DOM Manipulation** - Dynamic content rendering
- ✅ **Event Handling** - Click and keyboard events
- ✅ **Error Handling** - Try/catch and user-friendly messages
- ✅ **localStorage API** - Data persistence
- ✅ **Responsive Web Design** - Mobile-first approach
- ✅ **API Integration** - RESTful API consumption

## 📸 App Structure

```
SkyFetch/
├── index.html          # HTML structure
├── style.css           # Styling and animations
├── script.js           # JavaScript (OOP, localStorage, API calls)
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection to fetch weather data
- Free API key from OpenWeatherMap

### Steps

1. **Clone or download this project**

   ```bash
   git clone https://github.com/YOUR-USERNAME/skyfetch-weather-dashboard.git
   cd skyfetch-weather-dashboard
   ```

2. **Get a free API key**
   - Visit [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to API keys section
   - Copy your API key

3. **Add your API key**
   - Open `script.js`
   - Find this line at the bottom:

   ```javascript
   const app = new WeatherApp("4d8e6e7c3f8a5b2e1c9d4f7a2b5e1c8d");
   ```

   - Replace the string with your actual API key:

   ```javascript
   const app = new WeatherApp("YOUR_ACTUAL_API_KEY_HERE");
   ```

4. **Open in browser**
   - Open `index.html` in your web browser
   - Or use Live Server (VS Code extension) for better experience

5. **Start using the app**
   - Type a city name and press Enter or click Search
   - View current weather and 5-day forecast
   - Your recent searches are automatically saved
   - Refresh the page to auto-load your last searched city

## 📖 How It Works

### Architecture

The app uses **Object-Oriented Programming** with constructor functions and prototypes:

```javascript
// Constructor function
function WeatherApp(apiKey) {
    // Properties and DOM references
    this.apiKey = apiKey;
    this.recentSearches = [];
    // ... more properties
}

// Methods attached to prototype
WeatherApp.prototype.getWeather = async function(city) { ... }
WeatherApp.prototype.saveRecentSearch = function(city) { ... }
// ... more methods
```

### Main Features

#### 1. **Weather Search**

- User enters city name
- Fetch current weather and 5-day forecast using Promise.all()
- Display data with formatted information

#### 2. **Recent Searches (localStorage)**

- Save searches in browser's localStorage
- Keep only last 5 unique searches
- Remove duplicates automatically
- Display as clickable buttons for quick access

#### 3. **Auto-load Last City**

- Store last searched city in localStorage
- Load automatically when user returns to app
- Provides seamless user experience

#### 4. **Error Handling**

- City not found errors (404)
- Network errors
- User-friendly error messages

#### 5. **Responsive Design**

- Mobile-first approach
- Grid-based layout
- Adapts to all screen sizes
- Touch-friendly buttons

## 💾 localStorage Data

The app saves two pieces of data:

```javascript
// Recent searches (array of city names)
localStorage.recentSearches = '["London","Paris","Tokyo","New York","Sydney"]';

// Last searched city (string)
localStorage.lastCity = "London";
```

**Access in browser:**

1. Open Developer Tools (F12)
2. Go to Application/Storage tab
3. Click localStorage
4. You'll see the saved data

## 🔄 API Integration

### Current Weather API

```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={apiKey}&units=metric
```

Returns: Temperature, description, humidity, pressure, wind speed, etc.

### Forecast API

```
https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={apiKey}&units=metric
```

Returns: 40 forecasts (every 3 hours for 5 days)

### Made with Axios

```javascript
// Example API call
const response = await axios.get(url);
const data = response.data;
```

## 🎨 Styling Highlights

- **Gradient Background** - Purple to pink gradient
- **Glass-morphism Effects** - Semi-transparent cards
- **Smooth Animations** - Fade, slide, scale animations
- **Hover Effects** - Interactive button feedback
- **Responsive Grid** - Auto-fit columns on different screen sizes

## 📱 Responsive Breakpoints

- **Desktop** - Full layout with 5 forecast cards in a row
- **Tablet** - 3-4 forecast cards per row
- **Mobile** - Stacked layout, 1-2 forecast cards per row

## 🧪 Testing Checklist

- [x] Search multiple cities
- [x] View current weather and forecast
- [x] Click recent search buttons
- [x] Refresh page (last city loads)
- [x] Search same city twice (no duplicate)
- [x] Search 6+ cities (limited to 5)
- [x] Click Clear history
- [x] Test on mobile device
- [x] Test error handling (invalid city)
- [x] Check localStorage in DevTools

## 🐛 Troubleshooting

### Weather not loading?

- Check your API key is correct
- Verify internet connection
- Check browser console for errors (F12 → Console)
- API key might need 5-10 minutes to activate after creation

### Recent searches not saving?

- Enable localStorage in browser settings
- Clear browser cache and try again
- Check if in private/incognito mode (won't persist)

### Forecast not showing?

- Ensure API key is valid
- Wait for API to activate (up to 10 minutes)
- Check OpenWeatherMap API status

## 🚀 Deployment

To deploy this app live:

1. **Push to GitHub**

   ```bash
   git push origin main
   ```

2. **Deploy to Vercel** (Recommended)
   - Go to [Vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Select this repository
   - Click Deploy
   - Done! You'll get a live URL

3. **Alternative: Netlify**
   - Go to [Netlify.com](https://netlify.com)
   - Connect your GitHub
   - Select repository
   - Deploy

## 📚 Code Examples

### Add a New Feature: Temperature Toggle

```javascript
// Add button to HTML
<button id="temp-toggle">°C / °F</button>;

// Add method to WeatherApp
WeatherApp.prototype.toggleTemperature = function () {
  this.isCelsius = !this.isCelsius;
  // Re-display weather with new temperature unit
};
```

### Add Geolocation

```javascript
// Get user's location
navigator.geolocation.getCurrentPosition(function (position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  // Use lat/lon to fetch weather
});
```

## 🎓 Learning Resources

- [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN: JavaScript Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [MDN: Async/Await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await)
- [MDN: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Your Name Here**

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)

## 🙏 Acknowledgments

- Weather data provided by [OpenWeatherMap API](https://openweathermap.org/)
- Icons from [OpenWeatherMap](https://openweathermap.org/)
- Built as part of Frontend Web Development Advanced Course
- Thanks to the course instructors and community

## 🔮 Future Enhancements

- [ ] Add geolocation detection
- [ ] Temperature unit toggle (°C / °F)
- [ ] Weather alerts and warnings
- [ ] Hourly forecast view
- [ ] Weather maps integration
- [ ] Dark mode toggle
- [ ] More weather details (UV index, visibility)
- [ ] Weather condition animations
- [ ] PWA features (offline support)
- [ ] Search suggestions/autocomplete
- [ ] Multiple city comparison
- [ ] Air quality index

## 🎉 Project Statistics

- **Total Development Time:** ~4 hours (4 sessions × 45-60 mins)
- **Lines of Code:** ~700 (HTML + CSS + JS)
- **JavaScript Concepts:** 15+
- **CSS Features Used:** 20+
- **API Endpoints:** 2 (Current Weather + 5-Day Forecast)

---

**Made with ❤️ and ☕**

If you found this project helpful, please give it a ⭐ on GitHub!

[View on GitHub](#) | [Live Demo](#) | [Report Issues](#)
