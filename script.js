// script.js
// Update clock function
function updateClock() {
    const now = new Date();
    
    // Format time
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Format date
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const day = days[now.getDay()];
    const month = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    
    document.getElementById('date').textContent = `${day}, ${month} ${date}, ${year}`;
}

// Simulated weather data (since we can't access real API without a key)
function updateWeather() {
    // In a real implementation, you would fetch this from a weather API
    const weatherData = {
        temperature: Math.floor(Math.random() * 10) + 20, // Random between 20-30
        humidity: Math.floor(Math.random() * 30) + 50, // Random between 50-80
        windSpeed: (Math.random() * 10 + 2).toFixed(1), // Random between 2-12
        feelsLike: Math.floor(Math.random() * 10) + 22, // Random between 22-32
        pressure: Math.floor(Math.random() * 20) + 1000, // Random between 1000-1020
        description: ['Sunny', 'Cloudy', 'Partly Cloudy', 'Rainy'][Math.floor(Math.random() * 4)], // Random condition
        icon: ['☀️', '☁️', '⛅', '🌧️'][Math.floor(Math.random() * 4)], // Random icon
        location: 'New York, US'
    };

    // Update DOM with weather data
    document.getElementById('temperature').textContent = `${weatherData.temperature}°C`;
    document.getElementById('humidity').textContent = `${weatherData.humidity}%`;
    document.getElementById('wind-speed').textContent = `${weatherData.windSpeed} km/h`;
    document.getElementById('feels-like').textContent = `${weatherData.feelsLike}°C`;
    document.getElementById('pressure').textContent = `${weatherData.pressure} hPa`;
    document.getElementById('weather-desc').textContent = weatherData.description;
    document.getElementById('weather-icon').textContent = weatherData.icon;
    document.getElementById('location').textContent = weatherData.location;
}

// Initial update
updateClock();
updateWeather();

// Update clock every second
setInterval(updateClock, 1000);

// Update weather every minute (simulated)
setInterval(updateWeather, 60000);