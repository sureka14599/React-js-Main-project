import React, { useState, useEffect } from "react";
import "./weather.css";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("celsius");
  const [error, setError] = useState("");

  const API_KEY = "f6212b8b8b8b8b8b8b8b8b8b8b8b8b8b"; 

  const fetchWeather = async (cityName) => {
    if (!cityName) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getLocationWeather = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );

        const data = await res.json();
        setWeather(data);
        setCity(data.name);
      },
      () => setError("Location access denied")
    );
  };

  useEffect(() => {
    getLocationWeather();
  }, []);

  const temp =
    unit === "celsius"
      ? Math.round(weather?.main?.temp || 0)
      : Math.round((weather?.main?.temp || 0) * 1.8 + 32);

  return (
    <div className="weather-container">
      <h1>Weather App</h1>  {/* Must be here, unconditional */}
      <p>Day 10: useEffect + API Fetching</p>

      <div className="weather-search">
        <input
          className="weather-input"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          onKeyDown={(e) => e.key === "Enter" && fetchWeather(city)}
        />

        <button className="btn-primary" onClick={() => fetchWeather(city)}>
          Search
        </button>

        <button
          className="btn-primary"
          onClick={getLocationWeather}
          style={{ marginLeft: "10px" }}
        >
          My Location
        </button>
      </div>

      {loading && <div className="weather-loading">⏳ Loading...</div>}

      {error && <p className="error-text">{error}</p>}

      {weather && (
        <div className="weather-info">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <div className="weather-temp">
            {temp}°{unit === "celsius" ? "C" : "F"}
          </div>

          <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p className="desc">{weather.weather[0].description}</p>

          <div className="unit-toggle">
            <button
              className="btn-primary"
              onClick={() => setUnit("celsius")}
            >
              °C
            </button>
            <button
              className="btn-primary"
              onClick={() => setUnit("fahrenheit")}
            >
              °F
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
