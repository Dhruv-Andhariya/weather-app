const apiKey = "754e94c7d73792a070216810487874b5";

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  if (city) {
    fetchWeather(city);
  }
});

async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weatherDisplay").innerText = error.message;
  }
}

function displayWeather(data) {
  const { name, main, weather } = data;
  const info = `
    <h2>${name}</h2>
    <p>${weather[0].description}</p>
    <p>🌡️ ${main.temp} °C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
  `;
  document.getElementById("weatherDisplay").innerHTML = info;
}