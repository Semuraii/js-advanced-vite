import "./style.css";
import axios from "axios";

document.querySelector("#app").innerHTML = `
<div class="container">
<h1>⛅ Weather App</h1>

<input
type="text"
id="city"
placeholder="Enter city name"
>

<button id="searchBtn">Search</button>
<div id="weather"></div>
</div>
`;

const apiKey = "00743fc8abffea7427602a6613fe5639";

async function getWeather() {
  const city = document.getElementById("city").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const weather = response.data;

   document.getElementById("weather").innerHTML = `
   <h2>${weather.name}</h2>
   
   <imgsrc="https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png" alt="Weather icon">
   
   <p><strong>🌡️ ${Math.round(weather.main.temp)} °C</strong></p>
   <p>🌦️ Weather: ${weather.weather[0].description}</p>
   <p>💧 Humidity: ${weather.main.humidity}%</p>
   <p>💨 Wind Speed: ${weather.wind.speed} m/s</p>
   `;
  } catch (error) {
    document.getElementById("weather").innerHTML = `
    <p>City not found</p>
    `;
    console.error("Error fetching weather data:", error.response ? error.response.data : error.message);
  }
}

document.getElementById("searchBtn").addEventListener("click", getWeather);

document.getElementById("city").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});
