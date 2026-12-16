
// =====================================
// 1. Select HTML Elements
// =====================================

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const dashboard = document.getElementById("weather-dashboard");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const currentDate = document.getElementById("current-date");

const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weather-description");
const weatherIcon = document.getElementById("weather-icon");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const feelsLike = document.getElementById("feels-like");
const uvIndex = document.getElementById("uv-index");

const lastUpdated = document.getElementById("last-updated");
const forecastContainer = document.getElementById("forecast-container");

const cityButtons = document.querySelectorAll(".city-btn");


// =====================================
// 2. API Configuration
// =====================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

const STORAGE_KEY = "weatherwise_last_city";

let isLoading = false;


// =====================================
// 3. Weather Code Mapping
// =====================================

function getWeatherInfo(code, isDay = true) {

    const weatherCodes = {

        0: ["Clear sky", isDay ? "☀️" : "🌙"],

        1: ["Mainly clear", isDay ? "🌤️" : "🌙"],
        2: ["Partly cloudy", "⛅"],
        3: ["Overcast", "☁️"],

        45: ["Foggy", "🌫️"],
        48: ["Freezing fog", "🌫️"],

        51: ["Light drizzle", "🌦️"],
        53: ["Moderate drizzle", "🌦️"],
        55: ["Heavy drizzle", "🌧️"],

        56: ["Light freezing drizzle", "🌧️"],
        57: ["Heavy freezing drizzle", "🌧️"],

        61: ["Light rain", "🌦️"],
        63: ["Moderate rain", "🌧️"],
        65: ["Heavy rain", "🌧️"],

        66: ["Light freezing rain", "🌧️"],
        67: ["Heavy freezing rain", "🌧️"],

        71: ["Light snowfall", "🌨️"],
        73: ["Moderate snowfall", "🌨️"],
        75: ["Heavy snowfall", "❄️"],
        77: ["Snow grains", "❄️"],

        80: ["Light rain showers", "🌦️"],
        81: ["Moderate rain showers", "🌧️"],
        82: ["Heavy rain showers", "🌧️"],

        85: ["Light snow showers", "🌨️"],
        86: ["Heavy snow showers", "❄️"],

        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with hail", "⛈️"],
        99: ["Severe thunderstorm with hail", "⛈️"]

    };

    const weather = weatherCodes[code] ||
        ["Unknown weather", "🌡️"];

    return {
        description: weather[0],
        icon: weather[1]
    };

}


// =====================================
// 4. Fetch JSON Data
// =====================================

async function fetchJSON(url) {

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 15000);

    try {

        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {

            throw new Error(
                "Unable to retrieve weather data. Please try again."
            );

        }

        return await response.json();

    } finally {

        clearTimeout(timeout);

    }

}


// =====================================
// 5. Find City Coordinates
// =====================================

async function getCityCoordinates(city) {

    const params = new URLSearchParams({

        name: city,
        count: "1",
        language: "en",
        format: "json"

    });

    const url = `${GEOCODING_API}?${params}`;

    const data = await fetchJSON(url);

    if (!data.results || data.results.length === 0) {

        throw new Error(
            "City not found. Please enter a valid city name."
        );

    }

    return data.results[0];

}


// =====================================
// 6. Retrieve Weather Information
// =====================================

async function getWeather(latitude, longitude) {

    const params = new URLSearchParams({

        latitude: latitude,
        longitude: longitude,

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m",
            "is_day"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "uv_index_max"
        ].join(","),

        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "auto",
        forecast_days: "5"

    });

    const url = `${WEATHER_API}?${params}`;

    const data = await fetchJSON(url);

    if (!data.current || !data.daily) {

        throw new Error(
            "Weather information is unavailable."
        );

    }

    return data;

}


// =====================================
// 7. Format Date and Values
// =====================================

function formatDate(dateString, options) {

    // Treat the API date as a calendar date
    // without shifting it to the browser timezone.

    const date = new Date(
        dateString.split("T")[0] + "T00:00:00Z"
    );

    return date.toLocaleDateString("en-GB", {

        ...options,
        timeZone: "UTC"

    });

}


function formatValue(value, unit = "", decimals = 0) {

    if (!Number.isFinite(value)) {
        return "N/A";
    }

    return value.toFixed(decimals) + unit;

}


// =====================================
// 8. Display Current Weather
// =====================================

function displayCurrentWeather(location, data) {

    const current = data.current;

    const weather = getWeatherInfo(

        current.weather_code,
        current.is_day === 1

    );


    // City and Country

    cityName.textContent = [
        location.name,
        location.country
    ].filter(Boolean).join(", ");


    // Current Date

    currentDate.textContent = formatDate(current.time, {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    });


    // Main Weather Details

    temperature.textContent = formatValue(
        current.temperature_2m,
        "°C"
    );

    weatherDescription.textContent =
        weather.description;

    weatherIcon.textContent = weather.icon;


    // Additional Weather Details

    humidity.textContent = formatValue(
        current.relative_humidity_2m,
        "%"
    );

    windSpeed.textContent = formatValue(
        current.wind_speed_10m,
        " km/h",
        1
    );

    feelsLike.textContent = formatValue(
        current.apparent_temperature,
        "°C"
    );

    uvIndex.textContent = formatValue(
        data.daily.uv_index_max[0],
        "",
        1
    );


    // Weather Data Time in the City's Timezone

    const time = current.time.split("T")[1];

    lastUpdated.textContent =
        `Weather data time: ${time} (${data.timezone_abbreviation || data.timezone})`;

}


// =====================================
// 9. Create Forecast Elements
// =====================================

function createElement(tag, className, content) {

    const element = document.createElement(tag);

    element.className = className;

    element.textContent = content;

    return element;

}


// =====================================
// 10. Display Five-Day Forecast
// =====================================

function displayForecast(daily) {

    forecastContainer.replaceChildren();

    daily.time.forEach((date, index) => {

        const weather = getWeatherInfo(
            daily.weather_code[index]
        );


        const card = document.createElement("article");

        card.className = "card forecast-card";


        // Day Name

        const day = createElement(

            "h3",

            "forecast-day",

            index === 0
                ? "Today"
                : formatDate(date, {
                    weekday: "long"
                })

        );


        // Date

        const forecastDate = createElement(

            "p",

            "forecast-date",

            formatDate(date, {

                day: "numeric",
                month: "short"

            })

        );


        // Weather Icon

        const icon = createElement(

            "div",
            "forecast-icon",
            weather.icon

        );

        icon.setAttribute("aria-hidden", "true");


        // Weather Description

        const description = createElement(

            "p",
            "forecast-description",
            weather.description

        );


        // Maximum Temperature

        const temp = createElement(

            "p",

            "forecast-temp",

            formatValue(
                daily.temperature_2m_max[index],
                "°"
            ) + " / "

        );


        // Minimum Temperature

        const minTemp = createElement(

            "span",

            "min-temp",

            formatValue(
                daily.temperature_2m_min[index],
                "°"
            )

        );


        temp.appendChild(minTemp);


        card.append(

            day,
            forecastDate,
            icon,
            description,
            temp

        );


        forecastContainer.appendChild(card);

    });

}


// =====================================
// 11. Loading State
// =====================================

function setLoading(state) {

    isLoading = state;

    loading.hidden = !state;

    searchBtn.disabled = state;

    searchBtn.textContent = state
        ? "Searching..."
        : "Search";

    cityButtons.forEach(button => {

        button.disabled = state;

    });

}


// =====================================
// 12. Error Handling
// =====================================

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.hidden = false;

}


function hideError() {

    errorMessage.textContent = "";

    errorMessage.hidden = true;

}


// =====================================
// 13. Local Storage
// =====================================

function saveLastCity(city) {

    try {

        localStorage.setItem(STORAGE_KEY, city);

    } catch (error) {

        console.warn("Unable to save city:", error);

    }

}


function getLastCity() {

    try {

        return localStorage.getItem(STORAGE_KEY)
            || "Colombo, Sri Lanka";

    } catch (error) {

        return "Colombo, Sri Lanka";

    }

}


// =====================================
// 14. Main Application Function
// =====================================

async function searchWeather(city) {

    if (isLoading) return;

    city = city.trim();

    hideError();

    if (city.length < 2) {

        showError("Please enter a valid city name.");

        return;

    }


    setLoading(true);

    dashboard.hidden = true;


    try {

        // Step 1: Find City Coordinates

        const location = await getCityCoordinates(city);


        // Step 2: Get Weather Data

        const weatherData = await getWeather(

            location.latitude,
            location.longitude

        );


        // Step 3: Display Results

        displayCurrentWeather(location, weatherData);

        displayForecast(weatherData.daily);


        // Step 4: Save Last Searched City

        saveLastCity(city);

        cityInput.value = city;


        // Step 5: Show Dashboard

        dashboard.hidden = false;

    } catch (error) {

        console.error("Weather error:", error);

        if (error.name === "AbortError") {

            showError(
                "Request timed out. Please try again."
            );

        } else if (error instanceof TypeError) {

            showError(
                "Network error. Please check your internet connection."
            );

        } else {

            showError(
                error.message || "Unable to load weather information."
            );

        }

    } finally {

        setLoading(false);

    }

}


// =====================================
// 15. Search Form Event
// =====================================

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchWeather(cityInput.value);

});


// =====================================
// 16. Popular City Buttons
// =====================================

cityButtons.forEach(button => {

    button.addEventListener("click", function () {

        const city = button.dataset.city;

        searchWeather(city);

    });

});


// =====================================
// 17. Initialize Application
// =====================================

const initialCity = getLastCity();

cityInput.value = initialCity;

searchWeather(initialCity);
