import axios from "axios";

const API_KEY = process.env.REACT_APP_WEATHER_API;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Current weather by city name
export const getWeather = async (city, unit = "metric") => {
  try {
    const response = await axios.get(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching current weather:", error.response?.data || error.message);
    throw error;
  }
};

// Current weather by GPS coordinates
export const getWeatherByCoords = async (lat, lon, unit = "metric") => {
  try {
    const response = await axios.get(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching weather by coords:", error.response?.data || error.message);
    throw error;
  }
};

// 5-day / 3-hour forecast by city name
export const getForecast = async (city, unit = "metric") => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching forecast:", error.response?.data || error.message);
    throw error;
  }
};

// 5-day / 3-hour forecast by GPS coordinates
export const getForecastByCoords = async (lat, lon, unit = "metric") => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching forecast by coords:", error.response?.data || error.message);
    throw error;
  }
};