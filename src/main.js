import "./style.css"
import { getWeather, getForecast } from "./weather.js"

const form = document.getElementById("weather-form")
const cityInput = document.getElementById("city")
const output = document.getElementById("output")
const forecastBox = document.getElementById("forecast")
const loading = document.getElementById("loading")

form.addEventListener("submit", async (e) => {

  e.preventDefault()

  const city = cityInput.value.trim()

  if (!city) return

  showLoading(true)

  const weather = await getWeather(city)

  showLoading(false)

  if (weather.error) {
    output.textContent = weather.error
    return
  }

  displayWeather(weather)

  const forecast = await getForecast(city)

  displayForecast(forecast)

  // store only current city
  localStorage.setItem("currentCity", city)

})

function displayWeather(data) {

  output.innerHTML = `

  <h2>${data.name}, ${data.country}</h2>

  <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png">

  <h1>${data.temp}°C</h1>

  <p>${data.condition}</p>

  <div class="details">

    <div class="box">
      <p>Humidity</p>
      <strong>${data.humidity}%</strong>
    </div>

    <div class="box">
      <p>Wind</p>
      <strong>${data.wind} m/s</strong>
    </div>

  </div>

  `

  setBackground(data.condition)
}

function displayForecast(data) {

  forecastBox.innerHTML = ""

  data.forEach(day => {

    const date = new Date(day.date).toLocaleDateString()

    forecastBox.innerHTML += `

    <div class="forecast-card">

      <p>${date}</p>

      <img src="https://openweathermap.org/img/wn/${day.icon}.png">

      <p>${day.temp}°C</p>

    </div>

    `
  })
}

function setBackground(condition) {

  document.body.className = ""

  condition = condition.toLowerCase()

  if (condition.includes("clear")) {
    document.body.classList.add("sunny")
  }

  else if (condition.includes("rain")) {
    document.body.classList.add("rain")
  }

  else if (condition.includes("cloud")) {
    document.body.classList.add("clouds")
  }

  else if (condition.includes("snow")) {
    document.body.classList.add("snow")
  }
}

function showLoading(state) {

  loading.classList.toggle("hidden", !state)

}

/* Load last searched city automatically */

async function loadLastCity() {

  const city = localStorage.getItem("currentCity")

  if (!city) return

  showLoading(true)

  const weather = await getWeather(city)

  showLoading(false)

  if (!weather.error) {

    displayWeather(weather)

    const forecast = await getForecast(city)

    displayForecast(forecast)

  }
}

loadLastCity()
