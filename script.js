import { getWeather, getForecast } from "./APi.js";


function shoWcoutry(data) {

  document.getElementById("result").innerHTML = `
  <h2>${data.name}, ${data.sys.country}</h2>
  <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="ícone do clima">
  <p class="temp-principal">${data.main.temp}°C</p>
  <p class="descricao">${data.weather[0].description}</p>

  <div class="divisor"></div>

  <div class="stats">
    <div class="stat">
      <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>
      <span class="stat-label">Fells like</span>
      <span class="stat-valor">${data.main.feels_like}°C</span>
    </div>
    <div class="stat">
      <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69s-7 7.44-7 12a7 7 0 0 0 14 0c0-4.56-7-12-7-12Z"/></svg>
      <span class="stat-label">Humidity</span>
      <span class="stat-valor">${data.main.humidity}%</span>
    </div>
    <div class="stat">
      <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>
      <span class="stat-label">Wind</span>
      <span class="stat-valor">${data.wind.speed} m/s</span>
    </div>
  </div>
`;
}


function shoWforecast(list) {
  document.getElementById("forecast").innerHTML = list.map(function (item, index) {

    let dateObj = new Date(item.dt_txt);
    let weekday001 = dateObj.toLocaleDateString('en-US', { weekday: 'long' });

    return `
      <div class="forecast-card" style="animation-delay: ${index * 0.1}s">
        <p>${weekday001}</p>
        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="ícone">
        <p>${item.main.temp}°C</p>
      </div>
    `;
  }).join("");
}

let button = document.getElementById("searchBtn");

button.addEventListener("click", async function () {

  let city = document.getElementById("city").value;
  console.log(city);


  document.getElementById("result").innerHTML = `<div class="spinner"></div>`;


  try {
    let [data, forecastDaily] = await Promise.all([
      getWeather(city),
      getForecast(city),
    ])



    localStorage.setItem("countryData", JSON.stringify(data));
    localStorage.setItem("forecastData", JSON.stringify(forecastDaily));


    shoWcoutry(data)
    shoWforecast(forecastDaily)




  } catch (erro) {
    if (erro.message === "CITY_NOT_FOUND") {
      document.getElementById("result").innerHTML = `<p>City not found. Please try again.</p>`;
    } else {
      document.getElementById("result").innerHTML = `<p>No internet connection.</p>`;
    }
  }

});

let countryData = localStorage.getItem("countryData");
let forecastData = localStorage.getItem("forecastData");

if (countryData && forecastData) {
  let data = JSON.parse(countryData);
  let forecastDaily = JSON.parse(forecastData);

  shoWcoutry(data);
  shoWforecast(forecastDaily);
}