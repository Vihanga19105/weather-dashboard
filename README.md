
# WeatherWise - Weather Dashboard

WeatherWise is a responsive weather dashboard that allows users to search for cities worldwide, view current weather conditions, and explore five-day weather forecasts.

The application is built using HTML, CSS, and vanilla JavaScript, integrating the Open-Meteo Weather and Geocoding APIs to retrieve weather information dynamically.

## Features

- Search weather information by city name.
- Display current temperature and weather conditions.
- View humidity, wind speed, apparent temperature, and maximum daily UV index.
- Display a five-day weather forecast.
- Dynamic weather icons based on weather conditions.
- Quick access to popular cities.
- Loading indicators during API requests.
- Error handling for invalid cities and network failures.
- Remember the last searched city using Local Storage.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- Fetch API
- Local Storage API
- Git and GitHub

## Application Screenshot

![WeatherWise Dashboard](assets/images/dashboard.png)

## Project Structure

```text
weather-dashboard/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── assets/
    └── images/
        └── dashboard.png
```

## How It Works

1. The user searches for a city.
2. The Geocoding API retrieves the city's geographical coordinates.
3. The Weather API retrieves weather information using the coordinates.
4. JavaScript processes the JSON response.
5. The dashboard dynamically displays current weather and forecast information.
6. Local Storage saves the last successfully searched city.

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Vihanga19105/weather-dashboard.git
```

2. Open the project folder in Visual Studio Code.
3. Open index.html using Live Server.
4. Search for a city to view its weather information.

An internet connection is required to retrieve weather data.

No API key or backend server is required for this non-commercial project.

## Key Concepts Implemented

- REST API integration
- HTTP GET requests
- Asynchronous JavaScript
- Promises and Async/Await
- JSON response processing
- DOM manipulation
- Event handling
- Error and exception handling
- Request timeout handling
- Browser Local Storage
- CSS Grid and Flexbox
- Responsive web design

## API References

- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

Weather data is provided by Open-Meteo under the CC BY 4.0 data licence. Location data is provided by GeoNames.

## Future Improvements

- Hourly weather forecasts
- Current location detection
- Celsius and Fahrenheit conversion
- Sunrise and sunset information
- Multiple favourite cities
- Interactive weather charts
- Dynamic backgrounds based on weather conditions

## Author

Vihanga Pathirana

Developed as part of a personal software engineering mini-project series to strengthen practical frontend development, REST API integration, and asynchronous programming skills.
