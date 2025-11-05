const apiKey = "eab696fb40044e4bac775455250511";
const weatherInfo = document.getElementById("weatherInfo");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    weatherInfo.innerHTML = `<p class="error">Please enter a city name.</p>`;
    return;
  }
  getWeather(city);
});

async function getWeather(city) {
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    weatherInfo.innerHTML = `<p>Loading...</p>`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name, country } = data.location;
  const { temp_c, condition, humidity, wind_kph } = data.current;

  weatherInfo.innerHTML = `
    <h2>${name}, ${country}</h2>
    <img src="https:${condition.icon}" alt="${condition.text}">
    <p><strong>${condition.text}</strong></p>
    <p>🌡️ Temperature: ${temp_c}°C</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>🌬️ Wind: ${wind_kph} km/h</p>
  `;
}
