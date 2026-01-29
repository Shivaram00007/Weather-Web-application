/* =====================================
   CONFIGURATION
===================================== */
const apiKey = "59d2a1d40e6f3f47be73bd7f615f1025";

/* =====================================
   DOM ELEMENTS
===================================== */
const cityInput = document.getElementById("city");
const cityNameEl = document.getElementById("city-name");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("icon");
const loader = document.getElementById("loader");
const weatherCard = document.querySelector(".weather-card");
const themeToggle = document.getElementById("themeToggle");

/* =====================================
   DARK MODE TOGGLE
===================================== */
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

/* =====================================
   MAIN FUNCTION
===================================== */
async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  showLoader();

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found. Please try again.");
      hideLoader();
      return;
    }

    updateUI(data);
    changeBackground(data.weather[0].main);
    hideLoader();

  } catch (error) {
    console.error("Error fetching weather data:", error);
    alert("Unable to fetch weather data. Please try again later.");
    hideLoader();
  }
}

/* =====================================
   UI UPDATE FUNCTIONS
===================================== */
function updateUI(data) {
  cityNameEl.textContent = data.name;
  tempEl.textContent = `${data.main.temp} °C`;
  humidityEl.textContent = `${data.main.humidity} %`;
  windEl.textContent = `${data.wind.speed} km/h`;

  const iconCode = data.weather[0].icon;
  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

/* =====================================
   LOADER CONTROLS
===================================== */
function showLoader() {
  loader.classList.remove("hidden");
  weatherCard.style.opacity = "0.4";
}

function hideLoader() {
  loader.classList.add("hidden");
  weatherCard.style.opacity = "1";
}

/* =====================================
   BACKGROUND BASED ON WEATHER
===================================== */
function changeBackground(weather) {
  switch (weather) {
    case "Clear":
      document.body.style.background =
        "linear-gradient(135deg, #fceabb, #f8b500)";
      break;

    case "Clouds":
      document.body.style.background =
        "linear-gradient(135deg, #bdc3c7, #2c3e50)";
      break;

    case "Rain":
      document.body.style.background =
        "linear-gradient(135deg, #4e54c8, #8f94fb)";
      break;

    case "Snow":
      document.body.style.background =
        "linear-gradient(135deg, #e6dada, #274046)";
      break;

    default:
      document.body.style.background =
        "linear-gradient(135deg, #74ebd5, #9face6)";
  }
}
