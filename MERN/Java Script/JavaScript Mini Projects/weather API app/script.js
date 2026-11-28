// ========================================
// API URLs
// ========================================

const GEOCODING_URL =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL =
    "https://api.open-meteo.com/v1/forecast";

const REVERSE_GEOCODING_URL =
    "https://nominatim.openstreetmap.org/reverse";


// ========================================
// DOM Elements
// ========================================

const weatherForm =
    document.getElementById("weatherForm");

const cityInput =
    document.getElementById("cityInput");

const statusElement =
    document.getElementById("status");

const weatherResult =
    document.getElementById("weatherResult");

const locationButton =
    document.getElementById("locationButton");

const refreshStatus =
    document.getElementById("refreshStatus");

let lastLocation = null;
let refreshTimer = null;
let nextRefreshAt = null;


// ========================================
// Get City Coordinates
// ========================================

async function getCoordinates(city) {

    // Build geocoding URL
    const url =
        `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`;

    // Send request
    const response =
        await fetch(url);

    // Check HTTP response
    if (!response.ok) {
        throw new Error(
            "Unable to find city"
        );
    }

    // Convert JSON to JavaScript
    const data =
        await response.json();

    // Check search result
    if (
        !data.results ||
        data.results.length === 0
    ) {
        throw new Error(
            "City not found"
        );
    }

    // Return first result
    return data.results[0];
}

async function getLocationName(latitude, longitude) {

    const url =
        `${REVERSE_GEOCODING_URL}?format=jsonv2&addressdetails=1` +
        `&zoom=10&accept-language=en&lat=${latitude}&lon=${longitude}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to identify your location");
    }

    const data = await response.json();
    const address = data.address || {};

    const preciseName =
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.suburb ||
        address.hamlet ||
        address.county ||
        address.state ||
        "Current location";

    return {
        name: preciseName,
        country: address.country || "Live GPS",
        country_code: address.country_code ? address.country_code.toUpperCase() : "GPS",
        latitude,
        longitude
    };
}


// ========================================
// Get Weather
// ========================================

async function getWeather(
    latitude,
    longitude
) {

    // Build weather API URL
    const url =
        `${WEATHER_URL}?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=` +
        `temperature_2m,` +
        `apparent_temperature,` +
        `relative_humidity_2m,` +
        `wind_speed_10m,` +
        `wind_direction_10m,` +
        `weather_code,is_day,cloud_cover,precipitation,pressure_msl` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max` +
        `&forecast_days=5&timezone=auto`;

    // Send request
    const response =
        await fetch(url);

    // Check HTTP response
    if (!response.ok) {
        throw new Error(
            "Unable to fetch weather"
        );
    }

    // Convert response to JavaScript
    const data =
        await response.json();

    return data;
}


// ========================================
// Convert Weather Code
// ========================================

function getWeatherDescription(code) {

    const descriptions = {

        0: "Clear sky",

        1: "Mainly clear",

        2: "Partly cloudy",

        3: "Overcast",

        45: "Fog",

        48: "Depositing rime fog",

        51: "Light drizzle",

        53: "Drizzle",

        55: "Heavy drizzle",

        56: "Freezing drizzle",

        57: "Heavy freezing drizzle",

        61: "Rain",

        63: "Moderate rain",

        65: "Heavy rain",

        71: "Snow",

        73: "Snowfall",

        75: "Heavy snowfall",

        77: "Snow grains",

        80: "Rain showers",

        81: "Heavy rain showers",

        82: "Violent rain showers",

        85: "Snow showers",

        86: "Heavy snow showers",

        95: "Thunderstorm",

        96: "Thunderstorm with hail",

        99: "Thunderstorm with heavy hail"
    };

    // Return description or fallback
    return descriptions[code]
        ?? "Unknown weather";
}

function getWeatherVisual(code, isDay) {

    if (code >= 95) return { symbol: "⛈️", className: "storm", label: "Storm" };
    if (code >= 71 || (code >= 85 && code <= 86)) return { symbol: "❄️", className: "snow", label: "Snow" };
    if (code >= 51 && code <= 67 || code >= 80) return { symbol: "🌧️", className: "rain", label: "Rain" };
    if (code >= 45 && code <= 48) return { symbol: "🌫️", className: "fog", label: "Fog" };
    if (code === 2 || code === 3) return { symbol: isDay ? "🌤️" : "☁️", className: "cloudy", label: "Cloudy" };
    return { symbol: isDay ? "☀️" : "🌙", className: isDay ? "clear-day" : "clear-night", label: isDay ? "Clear" : "Clear night" };
}

function getWindDirection(degrees) {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return directions[Math.round(degrees / 45) % 8];
}

function formatDay(date) {
    return new Intl.DateTimeFormat("en", { weekday: "short" }).format(new Date(date));
}

function renderForecast(weather) {
    return weather.daily.time.map((date, index) => {
        const visual = getWeatherVisual(weather.daily.weather_code[index], true);
        return `
            <article class="forecast-day">
                <strong>${index === 0 ? "Today" : formatDay(date)}</strong>
                <span class="forecast-symbol">${visual.symbol}</span>
                <span class="forecast-temp">${Math.round(weather.daily.temperature_2m_max[index])}°</span>
                <small>${Math.round(weather.daily.temperature_2m_min[index])}° low</small>
            </article>
        `;
    }).join("");
}


// ========================================
// Display Weather
// ========================================

function displayWeather(
    city,
    weather
) {

    // Get current weather
    const current =
        weather.current;

    // Convert code to description
    const description =
        getWeatherDescription(
            current.weather_code
        );

    const visual = getWeatherVisual(current.weather_code, current.is_day);

    const updated = new Date(current.time).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });

    lastLocation = { city, weather };
    nextRefreshAt = Date.now() + 300000;
    clearInterval(refreshTimer);
    refreshTimer = setInterval(refreshWeather, 300000);

    // Update UI
    weatherResult.innerHTML = `

        <section class="weather-card ${visual.className} ${current.is_day ? "day" : "night"}">
            <div class="dashboard-overview">
                <div class="weather-hero">
                <div>
                    <p class="location-label">CURRENT CONDITIONS</p>
                    <h2>${city.name}<span>${city.country || city.country_code}</span></h2>
                    <p class="updated">Updated ${updated} · Auto-refreshes every 5 min</p>
                </div>
                <div class="weather-symbol" aria-label="${visual.label}">${visual.symbol}</div>
                </div>
                <div class="temperature-row">
                    <p class="temperature">${Math.round(current.temperature_2m)}<sup>°C</sup></p>
                    <p class="condition">${description}<small>${current.is_day ? "Daylight" : "Nighttime"}</small></p>
                </div>
                <p class="feels-like">Feels like <strong>${Math.round(current.apparent_temperature)}°C</strong></p>
            </div>
            <div class="metrics">
                <div><span>💧</span><strong>${current.relative_humidity_2m}%</strong><small>Humidity</small></div>
                <div><span>💨</span><strong>${Math.round(current.wind_speed_10m)} km/h</strong><small>Wind ${getWindDirection(current.wind_direction_10m)}</small></div>
                <div><span>🌅</span><strong>${new Date(weather.daily.sunrise[0]).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</strong><small>Sunrise</small></div>
                <div><span>🌇</span><strong>${new Date(weather.daily.sunset[0]).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</strong><small>Sunset</small></div>
            </div>
            <div class="detail-grid">
                <article class="detail-panel"><span class="panel-label">ATMOSPHERE</span><strong>${current.cloud_cover}%</strong><p>Cloud cover</p><div class="meter"><i style="width: ${current.cloud_cover}%"></i></div></article>
                <article class="detail-panel"><span class="panel-label">RAIN CHANCE</span><strong>${weather.daily.precipitation_probability_max[0]}%</strong><p>Probability today</p><div class="meter rain-meter"><i style="width: ${weather.daily.precipitation_probability_max[0]}%"></i></div></article>
                <article class="detail-panel"><span class="panel-label">AIR PRESSURE</span><strong>${Math.round(current.pressure_msl)} <small>hPa</small></strong><p>At sea level</p><div class="panel-note">${current.pressure_msl > 1013 ? "Stable conditions" : "Change possible"}</div></article>
                <article class="detail-panel"><span class="panel-label">UV INDEX</span><strong>${Math.round(weather.daily.uv_index_max[0])}</strong><p>Today's maximum</p><div class="panel-note">${weather.daily.uv_index_max[0] > 5 ? "Protection advised" : "Low exposure"}</div></article>
            </div>
            <div class="forecast-header"><span>5-DAY OUTLOOK</span><button type="button" id="refreshButton">↻ Refresh</button></div>
            <div class="forecast">${renderForecast(weather)}</div>
        </div>
    `;

    document.getElementById("refreshButton").addEventListener("click", refreshWeather);
    updateRefreshStatus();
}


// ========================================
// Search Weather
// ========================================

async function searchWeather(city) {

    try {

        // Show loading state
        statusElement.textContent =
            "Loading weather...";

        // Clear previous result
        weatherResult.innerHTML = "";

        // Find city coordinates
        const location =
            await getCoordinates(city);

        // Get weather
        const weather =
            await getWeather(
                location.latitude,
                location.longitude
            );

        // Display weather
        displayWeather(
            location,
            weather
        );

        // Clear loading message
        statusElement.textContent = "";

    } catch (error) {

        // Display error
        statusElement.textContent =
            error.message;

        // Clear old result
        weatherResult.innerHTML = "";
    }
}

async function refreshWeather() {
    if (!lastLocation) return;

    try {
        statusElement.textContent = "Updating live weather...";
        const weather = await getWeather(lastLocation.city.latitude, lastLocation.city.longitude);
        displayWeather(lastLocation.city, weather);
        statusElement.textContent = "Live weather updated";
        setTimeout(() => { statusElement.textContent = ""; }, 2500);
    } catch (error) {
        statusElement.textContent = "Live update unavailable. Showing last reading.";
    }
}

function updateRefreshStatus() {
    if (!nextRefreshAt) return;
    const seconds = Math.max(0, Math.ceil((nextRefreshAt - Date.now()) / 1000));
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = String(seconds % 60).padStart(2, "0");
    refreshStatus.textContent = `Next live update in ${minutes}:${remainingSeconds}`;
    requestAnimationFrame(updateRefreshStatus);
}

function useMyLocation() {
    if (!navigator.geolocation) {
        statusElement.textContent = "Location is not supported by this browser.";
        return;
    }

    statusElement.textContent = "Finding your location...";
    navigator.geolocation.getCurrentPosition(async position => {
        try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const location = await getLocationName(latitude, longitude);
            const weather = await getWeather(location.latitude, location.longitude);
            displayWeather(location, weather);
            statusElement.textContent = `Showing weather for ${location.name}`;
        } catch (error) {
            statusElement.textContent = error.message;
        }
    }, () => {
        statusElement.textContent = "Location permission was not granted.";
    }, {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
    });
}


// ========================================
// Form Event
// ========================================

weatherForm.addEventListener(
    "submit",
    event => {

        // Prevent page refresh
        event.preventDefault();

        // Get city
        const city =
            cityInput.value.trim();

        // Ignore empty input
        if (city === "") {
            return;
        }

        // Start search
        searchWeather(city);
    }
);

locationButton.addEventListener("click", useMyLocation);