import React from "react";

// Sleek compact forecast SVG icons
const getForecastIcon = (iconCode) => {
  const code = iconCode ? iconCode.slice(0, 2) : "01";

  switch (code) {
    case "01": // Clear Sunny
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="fSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffb00" />
              <stop offset="100%" stopColor="#ff9f00" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="22" fill="url(#fSun)" />
        </svg>
      );
    case "02": // Partly Cloudy
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="35" r="14" fill="#ff9f00" />
          <path d="M30 65 A 10 10 0 0 1 40 46 A 15 15 0 0 1 68 50 A 10 10 0 0 1 68 68 L 30 68 Z" fill="#ffffff" opacity="0.9" />
        </svg>
      );
    case "03":
    case "04": // Overcast
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 60 A 10 10 0 0 1 30 43 A 14 14 0 0 1 55 47 A 10 10 0 0 1 55 64 Z" fill="#abbecf" />
          <path d="M35 70 A 13 13 0 0 1 48 50 A 18 18 0 0 1 78 54 A 13 13 0 0 1 78 74 Z" fill="#ffffff" />
        </svg>
      );
    case "09":
    case "10": // Rainy
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 55 A 12 12 0 0 1 36 34 A 16 16 0 0 1 63 38 A 12 12 0 0 1 63 60 Z" fill="#7d95a8" />
          <line className="svg-rain-drip" style={{ animationDelay: "0s" }} x1="38" y1="65" x2="34" y2="75" stroke="#00f2ff" strokeWidth="2.5" strokeLinecap="round" />
          <line className="svg-rain-drip" style={{ animationDelay: "0.5s" }} x1="48" y1="65" x2="44" y2="75" stroke="#00f2ff" strokeWidth="2.5" strokeLinecap="round" />
          <line className="svg-rain-drip" style={{ animationDelay: "1s" }} x1="58" y1="65" x2="54" y2="75" stroke="#00f2ff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "11": // Thunderstorm
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 52 A 12 12 0 0 1 36 31 A 16 16 0 0 1 63 35 A 12 12 0 0 1 63 57 Z" fill="#42445c" />
          <polygon points="46,55 38,66 45,66 41,78 52,64 45,64" fill="#ffbe0f" />
        </svg>
      );
    case "13": // Snowy
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 55 A 12 12 0 0 1 36 34 A 16 16 0 0 1 63 38 A 12 12 0 0 1 63 60 Z" fill="#b8cddb" />
          <circle cx="35" cy="68" r="2" fill="#ffffff" />
          <circle cx="48" cy="70" r="1.5" fill="#ffffff" />
          <circle cx="60" cy="67" r="2" fill="#ffffff" />
        </svg>
      );
    case "50": // Fog / Haze
    default:
      return (
        <svg className="forecast-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="40" x2="80" y2="40" stroke="#a3b8cc" strokeWidth="3" strokeLinecap="round" />
          <line x1="25" y1="50" x2="75" y2="50" stroke="#a3b8cc" strokeWidth="3" strokeLinecap="round" />
          <line x1="15" y1="60" x2="85" y2="60" stroke="#a3b8cc" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

function Forecast({ forecast, unit }) {
  if (!forecast || !forecast.list) return null;

  // Process list to fetch exactly 5 unique days
  const dailyData = [];
  const daysSeen = new Set();

  forecast.list.forEach((item) => {
    // Convert to Date
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const isMidday = item.dt_txt.includes("12:00:00");

    // Add first reading of each day
    if (!daysSeen.has(dayName)) {
      daysSeen.add(dayName);
      dailyData.push({
        dayName,
        temp_max: item.main.temp_max,
        temp_min: item.main.temp_min,
        icon: item.weather[0].icon,
        desc: item.weather[0].main
      });
    } else if (isMidday) {
      // Overwrite with midday reading if available for peak accuracy
      const idx = dailyData.findIndex((d) => d.dayName === dayName);
      if (idx !== -1) {
        dailyData[idx] = {
          dayName,
          temp_max: item.main.temp_max,
          temp_min: item.main.temp_min,
          icon: item.weather[0].icon,
          desc: item.weather[0].main
        };
      }
    }
  });

  // Ensure we display up to 5 days
  const displayForecast = dailyData.slice(0, 5);
  const tempUnit = unit === "metric" ? "°" : "°";

  return (
    <div className="forecast-board">
      <div className="forecast-title">
        <strong>5-Day Forecast</strong>
        <span>Atmosphere Trend</span>
      </div>

      <div className="forecast-scroll">
        {displayForecast.map((day, index) => (
          <div className="forecast-card animate-fade-in" key={index}>
            <span className="forecast-day">{day.dayName}</span>
            {getForecastIcon(day.icon)}
            <div className="forecast-temp">
              <span className="forecast-high">
                {Math.round(day.temp_max)}
                {tempUnit}
              </span>
              <span className="forecast-low">
                {Math.round(day.temp_min)}
                {tempUnit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
