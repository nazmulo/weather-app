// Weather data
const weatherData = {

    dhaka: {
        city: "Dhaka",
        temperature: 31,
        feels: 34,
        condition: "Sunny",
        icon: "☀️",
        humidity: "65%",
        wind: "14 km/h",
        visibility: "10 km",
        uv: "6"
    },

    chittagong: {
        city: "Chittagong",
        temperature: 29,
        feels: 32,
        condition: "Partly Cloudy",
        icon: "🌤️",
        humidity: "72%",
        wind: "18 km/h",
        visibility: "9 km",
        uv: "5"
    },

    sylhet: {
        city: "Sylhet",
        temperature: 27,
        feels: 30,
        condition: "Rainy",
        icon: "🌧️",
        humidity: "82%",
        wind: "12 km/h",
        visibility: "7 km",
        uv: "3"
    },

    rajshahi: {
        city: "Rajshahi",
        temperature: 34,
        feels: 37,
        condition: "Sunny",
        icon: "☀️",
        humidity: "55%",
        wind: "11 km/h",
        visibility: "12 km",
        uv: "8"
    },

    london: {
        city: "London",
        temperature: 18,
        feels: 17,
        condition: "Cloudy",
        icon: "☁️",
        humidity: "70%",
        wind: "15 km/h",
        visibility: "8 km",
        uv: "3"
    },

    tokyo: {
        city: "Tokyo",
        temperature: 28,
        feels: 31,
        condition: "Clear",
        icon: "🌤️",
        humidity: "68%",
        wind: "13 km/h",
        visibility: "11 km",
        uv: "7"
    }
};


// Get elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");


// Search function
function searchWeather() {

    const cityName = cityInput.value.trim().toLowerCase();

    if (cityName === "") {
        alert("Please enter a city name.");
        return;
    }

    const weather = weatherData[cityName];

    if (!weather) {
        alert(
            "City not available in demo data.\n\nTry: Dhaka, Chittagong, Sylhet, Rajshahi, London or Tokyo."
        );

        return;
    }

    updateWeather(weather);
}


// Update UI
function updateWeather(weather) {

    document.getElementById("city").textContent = weather.city;

    document.getElementById("temperature").textContent =
        weather.temperature;

    document.getElementById("feels").textContent =
        weather.feels;

    document.getElementById("condition").textContent =
        weather.condition;

    document.getElementById("weatherIcon").textContent =
        weather.icon;

    document.getElementById("humidity").textContent =
        weather.humidity;

    document.getElementById("wind").textContent =
        weather.wind;

    document.getElementById("visibility").textContent =
        weather.visibility;

    document.getElementById("uv").textContent =
        weather.uv;
}


// Search button
searchBtn.addEventListener("click", searchWeather);


// Enter key
cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchWeather();
    }

});


// Current date
const today = new Date();

const dateText = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
});

document.getElementById("date").textContent = dateText;