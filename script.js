const apiKey = "5f66214ce0c1f635aa0d9c53c5bf7349";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city");
const locationBtn = document.getElementById("location-btn");
const themeBtn = document.getElementById("theme-btn");
const forecastContainer = document.getElementById("forecast");
locationBtn.addEventListener("click", getLocationWeather);
searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerText = "☀️ Light Mode";
    }else{
        themeBtn.innerText = "🌙 Dark Mode";
    }
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found!");
            return;
        }

        document.getElementById("city-name").innerText = data.name;
        document.getElementById("temperature").innerText =
            `🌡️ Temperature: ${data.main.temp} °C`;
        document.getElementById("description").innerText =
            `🌤️ Weather: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText =
            `💨 Wind Speed: ${data.wind.speed} m/s`;
            const icon = data.weather[0].icon;

document.getElementById("weather-icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;
document.getElementById("loading").style.display = "none";
getForecast(city);
    } catch (error) {
        document.getElementById("loading").style.display = "none";
        alert("Something went wrong!");
    }
}
function getLocationWeather() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        document.getElementById("loading").style.display = "block";
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("city-name").innerText = data.name;
        document.getElementById("temperature").innerText =
            `🌡️ Temperature: ${data.main.temp} °C`;
        document.getElementById("description").innerText =
            `🌤️ Weather: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText =
            `💨 Wind Speed: ${data.wind.speed} m/s`;

        document.getElementById("weather-icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    });
}
async function getForecast(city) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    forecastContainer.innerHTML = "";

    const dailyData = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    dailyData.forEach(day => {

        const date = new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short"
        });

        const icon = day.weather[0].icon;

        const temp = Math.round(day.main.temp);

        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <h4>${date}</h4>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
                <p>${temp}°C</p>
            </div>
        `;
    });

}