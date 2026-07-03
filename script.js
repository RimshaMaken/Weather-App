const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("search");
const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const condition = document.getElementById("condition");

function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code === 1 || code === 2) return "🌤️";
    if (code === 3) return "☁️";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";
    return "🌡️";
}

function clearResults() {
    cityName.textContent = "";
    weatherIcon.textContent = "";
    temperature.textContent = "";
    feelsLike.textContent = "";
    humidity.textContent = "";
    condition.textContent = "";
}

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        clearResults();
        cityName.textContent = "Please enter a city name";
        return;
    }

    // Show loading state
    clearResults();
    cityName.textContent = "Loading...";

    try {
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const geoData = await geoResponse.json();

        // Check if any results were found
        if (!geoData.results || geoData.results.length === 0) {
            clearResults();
            cityName.textContent = "City not found. Try again.";
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const foundName = geoData.results[0].name;
        const foundCountry = geoData.results[0].country;

        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weathercode`);
        const weatherData = await weatherResponse.json();

        const temp = weatherData.current.temperature_2m;
        const feelsLikeVal = weatherData.current.apparent_temperature;
        const humidityVal = weatherData.current.relative_humidity_2m;
        const code = weatherData.current.weathercode;

        cityName.textContent = `${foundName}, ${foundCountry}`;
        weatherIcon.textContent = getWeatherIcon(code);
        temperature.textContent = `${temp}°C`;
        feelsLike.textContent = `Feels like ${feelsLikeVal}°C`;
        humidity.textContent = `Humidity: ${humidityVal}%`;
        condition.textContent = "Current weather";

    } catch (error) {
        clearResults();
        cityName.textContent = "Something went wrong. Try again.";
        console.log(error);
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});