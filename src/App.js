import React, { useEffect, useState } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import Highlights from "./components/Highlights";
import Loader from "./components/Loader";

import {
  getWeather,
  getWeatherByCoords,
  getForecast,
  getForecastByCoords
} from "./api/weatherApi";

function App() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric");
  const [errorMsg, setErrorMsg] = useState(null);
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("recent_searches");
    return saved ? JSON.parse(saved) : ["Delhi", "New York", "London", "Tokyo", "Sydney"];
  });

  // Save city to search history
  const saveRecentSearch = (name) => {
    if (!name) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== name.toLowerCase());
      const updated = [name, ...filtered].slice(0, 5);
      localStorage.setItem("recent_searches", JSON.stringify(updated));
      return updated;
    });
  };

  // Search by city name
  const searchWeather = async (targetCity = city, activeUnit = unit) => {
    if (!targetCity.trim()) return;
    try {
      setLoading(true);
      setErrorMsg(null);

      const [weatherData, forecastData] = await Promise.all([
        getWeather(targetCity, activeUnit),
        getForecast(targetCity, activeUnit)
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setCity(weatherData.name);
      saveRecentSearch(weatherData.name);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        setErrorMsg("Invalid OpenWeather API Key. Please check your .env file.");
      } else if (error.response?.status === 404) {
        setErrorMsg(`City "${targetCity}" not found. Try spelling it differently.`);
      } else {
        setErrorMsg("Failed to retrieve weather details. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Search by coordinates (for Geolocation)
  const searchWeatherByCoords = async (lat, lon, activeUnit = unit) => {
    try {
      setLoading(true);
      setErrorMsg(null);

      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCoords(lat, lon, activeUnit),
        getForecastByCoords(lat, lon, activeUnit)
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setCity(weatherData.name);
      saveRecentSearch(weatherData.name);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to get weather for your current position.");
    } finally {
      setLoading(false);
    }
  };

  // Geolocation trigger
  const getMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          searchWeatherByCoords(latitude, longitude, unit);
        },
        (error) => {
          console.warn("Geolocation permission denied or timed out:", error.message);
          // Fallback to default load
          searchWeather(city, unit);
        }
      );
    } else {
      searchWeather(city, unit);
    }
  };

  // Unit toggler
  const toggleUnit = () => {
    const nextUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(nextUnit);
    if (weather) {
      searchWeather(weather.name, nextUnit);
    }
  };

  // Initial load
  useEffect(() => {
    getMyLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine background animation class based on weather code
  const getWeatherTheme = () => {
    if (!weather || !weather.weather || weather.weather.length === 0) return "theme-sunny";
    const id = weather.weather[0].id;
    const main = weather.weather[0].main.toLowerCase();

    if (id >= 200 && id < 300) return "theme-stormy"; // Thunderstorm
    if (id >= 300 && id < 600) return "theme-rainy";  // Drizzle / Rain
    if (id >= 600 && id < 700) return "theme-snowy";  // Snow
    if (id >= 700 && id < 800) return "theme-misty";  // Atmospheric (Fog/Mist/Haze)
    if (id === 800) return "theme-sunny";             // Clear sky
    if (id > 800) {
      if (main.includes("cloud")) return "theme-cloudy";
      return "theme-sunny";
    }
    return "theme-sunny";
  };

  return (
    <div className={`app ${getWeatherTheme()}`}>
      <div className="container">
        <header className="header-bar">
          <h1 className="logo">Weather App</h1>
        </header>

        <SearchBar
          city={city}
          setCity={setCity}
          unit={unit}
          toggleUnit={toggleUnit}
          searchWeather={() => searchWeather(city, unit)}
          recentSearches={recentSearches}
          onSelectRecent={(item) => {
            setCity(item);
            searchWeather(item, unit);
          }}
          onMyLocation={getMyLocation}
        />

        {errorMsg && (
          <div className="error-badge">
            <span className="error-icon">⚠</span>
            <span className="error-text">{errorMsg}</span>
            <button className="error-close" onClick={() => setErrorMsg(null)}>×</button>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          weather && (
            <main className="weather-dashboard animate-fade-in">
              <div className="dashboard-grid">
                <div className="main-panel">
                  <WeatherCard weather={weather} unit={unit} />
                  {forecast && <Forecast forecast={forecast} unit={unit} />}
                </div>
                <div className="details-panel">
                  <Highlights weather={weather} unit={unit} />
                </div>
              </div>
            </main>
          )
        )}
      </div>
    </div>
  );
}

export default App;