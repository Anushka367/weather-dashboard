import { getCurrentWeather, getForecast } from "./api.js";
import { saveCity, getCity } from "./storage.js";

const cityInput = document.getElementById("cityInput");
const currentWeather = document.getElementById("currentWeather");
const forecast = document.getElementById("forecast");

// Load default city on start
loadWeather(getCity());

// Debounced search
let timer;
cityInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (cityInput.value.trim() !== "") {
      loadWeather(cityInput.value.trim());
    }
  }, 600);
});

async function loadWeather(city) {
  try {
    showLoader();
    const weatherData = await getCurrentWeather(city);
    const forecastData = await getForecast(city);

    saveCity(city);
    renderCurrentWeather(weatherData);
    renderForecast(forecastData);
  } catch (error) {
    showError(error.message);
  }
}

// UI FUNCTIONS
function showLoader() {
  currentWeather.innerHTML = `<div class="loader">Loading...</div>`;
  forecast.innerHTML = "";
}

function showError(message) {
  currentWeather.innerHTML = `<div class="error">${message}</div>`;
}

function renderCurrentWeather(data) {
  currentWeather.innerHTML = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
    <div class="temp">${Math.round(data.main.temp)}°C</div>
    <div class="desc">${data.weather[0].description}</div>

    <div class="details">
      <div class="detail-box">Humidity <span>${data.main.humidity}%</span></div>
      <div class="detail-box">Wind <span>${data.wind.speed} m/s</span></div>
      <div class="detail-box">Feels Like <span>${Math.round(data.main.feels_like)}°C</span></div>
    </div>
  `;
}

function renderForecast(data) {
  forecast.innerHTML = "";

  const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  dailyData.slice(0, 5).forEach(day => {
    forecast.innerHTML += `
      <div class="forecast-card">
        <h4>${new Date(day.dt_txt).toDateString().slice(0, 10)}</h4>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" />
        <div>${Math.round(day.main.temp)}°C</div>
      </div>
    `;
  });
}
