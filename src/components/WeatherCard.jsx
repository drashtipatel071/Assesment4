import React from "react";

// Premium hand-crafted animated weather SVGs matching OpenWeather codes
const getWeatherIcon = (iconCode) => {
  const code = iconCode ? iconCode.slice(0, 2) : "01";

  switch (code) {
    case "01": // Clear Sky / Sunny
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffb00" />
              <stop offset="60%" stopColor="#ff9f00" />
              <stop offset="100%" stopColor="#ff5e00" />
            </radialGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <circle cx="50" cy="50" r="22" fill="url(#sunGrad)" filter="url(#glow)" />
          <g className="svg-spin-slow" style={{ transformOrigin: "50px 50px" }}>
            <line x1="50" y1="12" x2="50" y2="4" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="50" y1="88" x2="50" y2="96" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="12" y1="50" x2="4" y2="50" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="88" y1="50" x2="96" y2="50" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="23" y1="23" x2="17" y2="17" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="77" y1="77" x2="83" y2="83" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="23" y1="77" x2="17" y2="83" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
            <line x1="77" y1="23" x2="83" y2="17" stroke="#ffbe0f" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );
    case "02": // Partly Cloudy
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="sunGradFew" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffb00" />
              <stop offset="100%" stopColor="#ff9f00" />
            </radialGradient>
            <linearGradient id="cloudGradFew" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#9cb3c9" />
            </linearGradient>
          </defs>
          <circle cx="38" cy="38" r="16" fill="url(#sunGradFew)" />
          <path className="svg-cloud-drift" d="M30 65 A 13 13 0 0 1 43 42 A 18 18 0 0 1 73 46 A 13 13 0 0 1 73 68 L 30 68 Z" fill="url(#cloudGradFew)" />
        </svg>
      );
    case "03":
    case "04": // Cloudy / Overcast
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cloudGradCloudy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#9cb3c9" />
            </linearGradient>
            <linearGradient id="darkCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#abbecf" />
              <stop offset="100%" stopColor="#63778a" />
            </linearGradient>
          </defs>
          <path className="svg-cloud-drift" style={{ animationDelay: "-2s" }} d="M15 58 A 12 12 0 0 1 27 40 A 16 16 0 0 1 54 44 A 12 12 0 0 1 54 65 L 15 65 Z" fill="url(#darkCloudGrad)" />
          <path className="svg-cloud-drift" d="M35 72 A 16 16 0 0 1 50 48 A 22 22 0 0 1 85 52 A 16 16 0 0 1 85 78 L 35 78 Z" fill="url(#cloudGradCloudy)" />
        </svg>
      );
    case "09":
    case "10": // Drizzle / Rain
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rainCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#abbecf" />
              <stop offset="100%" stopColor="#4f6375" />
            </linearGradient>
          </defs>
          <path className="svg-cloud-drift" d="M25 55 A 15 15 0 0 1 40 32 A 20 20 0 0 1 73 36 A 15 15 0 0 1 73 62 L 25 62 Z" fill="url(#rainCloudGrad)" />
          {/* animated raindrops */}
          <line className="svg-rain-drip" style={{ animationDelay: "0s" }} x1="36" y1="70" x2="31" y2="82" stroke="#00f2ff" strokeWidth="3" strokeLinecap="round" />
          <line className="svg-rain-drip" style={{ animationDelay: "0.4s" }} x1="50" y1="70" x2="45" y2="82" stroke="#00f2ff" strokeWidth="3" strokeLinecap="round" />
          <line className="svg-rain-drip" style={{ animationDelay: "0.8s" }} x1="64" y1="70" x2="59" y2="82" stroke="#00f2ff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "11": // Thunderstorm
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="stormCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#555873" />
              <stop offset="100%" stopColor="#25273b" />
            </linearGradient>
          </defs>
          <path className="svg-cloud-drift" d="M25 52 A 15 15 0 0 1 40 29 A 20 20 0 0 1 73 33 A 15 15 0 0 1 73 59 L 25 59 Z" fill="url(#stormCloudGrad)" />
          {/* golden lightning bolt */}
          <polygon points="48,58 38,72 47,72 42,88 56,70 47,70" fill="#ffbe0f" style={{ animation: "pulse 0.6s infinite" }} />
        </svg>
      );
    case "13": // Snow
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="snowCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#bed2e3" />
            </linearGradient>
          </defs>
          <path className="svg-cloud-drift" d="M25 55 A 15 15 0 0 1 40 32 A 20 20 0 0 1 73 36 A 15 15 0 0 1 73 62 L 25 62 Z" fill="url(#snowCloudGrad)" />
          {/* snowflakes */}
          <circle className="svg-rain-drip" style={{ animationDelay: "0s" }} cx="35" cy="72" r="3" fill="#ffffff" />
          <circle className="svg-rain-drip" style={{ animationDelay: "0.5s" }} cx="50" cy="74" r="2.5" fill="#ffffff" />
          <circle className="svg-rain-drip" style={{ animationDelay: "1s" }} cx="65" cy="71" r="3" fill="#ffffff" />
        </svg>
      );
    case "50": // Mist / Fog
    default:
      return (
        <svg className="svg-weather-icon svg-float" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <line className="svg-cloud-drift" x1="20" y1="35" x2="80" y2="35" stroke="#a3b8cc" strokeWidth="4" strokeLinecap="round" />
          <line className="svg-cloud-drift" style={{ animationDelay: "-1s" }} x1="25" y1="47" x2="75" y2="47" stroke="#a3b8cc" strokeWidth="4" strokeLinecap="round" />
          <line className="svg-cloud-drift" style={{ animationDelay: "-2s" }} x1="15" y1="59" x2="85" y2="59" stroke="#a3b8cc" strokeWidth="4" strokeLinecap="round" />
          <line className="svg-cloud-drift" style={{ animationDelay: "-3s" }} x1="30" y1="71" x2="70" y2="71" stroke="#a3b8cc" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

function WeatherCard({ weather, unit }) {
  // Format localized target city date using offset
  const getLocalDateString = (offset) => {
    // offset is in seconds
    const localTime = new Date(new Date().getTime() + offset * 1000 + new Date().getTimezoneOffset() * 60 * 1000);
    const options = { weekday: "long", day: "numeric", month: "short" };
    return localTime.toLocaleDateString("en-US", options);
  };

  const tempUnit = unit === "metric" ? "°C" : "°F";

  return (
    <div className="weather-card">
      <div className="location-meta">
        <h1>{weather.name}</h1>
        <p className="weather-date">
          {getLocalDateString(weather.timezone)}
        </p>
      </div>

      <div className="weather-art">
        {getWeatherIcon(weather.weather[0].icon)}
      </div>

      <div className="temp-container">
        <h2 className="main-temp">
          {Math.round(weather.main.temp)}{tempUnit}
        </h2>
        <div className="temp-range">
          <span>Feels like: <strong>{Math.round(weather.main.feels_like)}{tempUnit}</strong></span>
          <span>•</span>
          <span>H: <strong className="temp-high">{Math.round(weather.main.temp_max)}{tempUnit}</strong></span>
          <span>L: <strong className="temp-low">{Math.round(weather.main.temp_min)}{tempUnit}</strong></span>
        </div>
      </div>

      <span className="weather-desc-badge">
        {weather.weather[0].description}
      </span>
    </div>
  );
}

export default WeatherCard;