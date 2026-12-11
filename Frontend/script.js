const API_URL = "http://127.0.0.1:8000/weather/";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMsg = document.getElementById("errorMsg");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        errorMsg.textContent = "Please enter a city name";
        return;
    }

    errorMsg.textContent = "";

    try {
        const response = await fetch(`${API_URL}?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            errorMsg.textContent = data.error;
            return;
        }

        document.getElementById("cityName").textContent = data.city;
        document.getElementById("temperature").textContent = Math.round(data.temperature) + "°C";
        document.getElementById("description").textContent = data.description;
        document.getElementById("feelsLike").textContent = Math.round(data.feels_like);
        document.getElementById("humidity").textContent = data.humidity;
        document.getElementById("windSpeed").textContent = data.wind_speed;
        document.getElementById("country").textContent = data.country;

    } catch (error) {
        errorMsg.textContent = "Cannot connect to server. Is Django running?";
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});