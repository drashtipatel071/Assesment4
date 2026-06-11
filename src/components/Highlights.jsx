import React from "react";

function Highlights({ weather, unit }) {
  if (!weather) return null;

  const timezoneOffset = weather.timezone; // in seconds

  // Format localized time (e.g. "06:14 AM")
  const formatLocalTime = (timestamp) => {
    const localTime = new Date((timestamp + timezoneOffset + new Date().getTimezoneOffset() * 60) * 1000);
    return localTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  // Convert wind speed based on units
  const getWindSpeedString = () => {
    const rawSpeed = weather.wind.speed;
    if (unit === "metric") {
      // metric is m/s. Let's convert to km/h for a better standard reading
      return `${Math.round(rawSpeed * 3.6)} km/h`;
    } else {
      // imperial is mph
      return `${Math.round(rawSpeed)} mph`;
    }
  };

  // Calculate sun position along standard parabolic path (10,50 to 90,50 with peak at 50,10)
  const getSunPathPosition = () => {
    const now = Math.floor(Date.now() / 1000);
    const rise = weather.sys.sunrise;
    const set = weather.sys.sunset;

    if (now < rise || now > set) {
      return { cx: 0, cy: 0, visible: false, progress: 0 };
    }

    const totalDaylight = set - rise;
    const elapsed = now - rise;
    const progress = Math.min(Math.max(elapsed / totalDaylight, 0), 1);

    // X ranges from 10 to 90 on a 100px wide viewBox
    const cx = 10 + 80 * progress;
    // Y forms a curve peaking at 15
    const cy = 50 - 35 * Math.sin(progress * Math.PI);

    return { cx, cy, visible: true, progress };
  };

  const sunPos = getSunPathPosition();
  const sunriseTime = formatLocalTime(weather.sys.sunrise);
  const sunsetTime = formatLocalTime(weather.sys.sunset);

  // Format visibility in km or miles
  const getVisibilityString = () => {
    if (!weather.visibility) return "N/A";
    const km = weather.visibility / 1000;
    if (unit === "metric") {
      return `${km.toFixed(1)} km`;
    } else {
      const miles = km * 0.621371;
      return `${miles.toFixed(1)} mi`;
    }
  };

  // Humidity gauge stroke calculations
  const humidity = weather.main.humidity || 0;
  const radius = 30;
  const circumference = 2 * Math.PI * radius; // 188.49
  const humidityStrokeOffset = circumference - (humidity / 100) * circumference;

  return (
    <div className="highlights-container">
      <h2 className="section-label">Today's Highlights</h2>

      <div className="highlights-grid">
        {/* Wind Card with Live Compass */}
        <div className="highlight-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <span className="highlight-title">Wind Status</span>
          <div className="wind-widget">
            <div className="compass-container">
              <span className="compass-dial compass-n">N</span>
              <span className="compass-dial compass-s">S</span>
              <span className="compass-dial compass-e">E</span>
              <span className="compass-dial compass-w">W</span>
              <div
                className="compass-arrow"
                style={{ transform: `rotate(${weather.wind.deg || 0}deg)` }}
              />
            </div>
            <div>
              <div className="highlight-value" style={{ margin: 0 }}>
                {getWindSpeedString()}
              </div>
              <span className="highlight-meta">Direction: {weather.wind.deg || 0}°</span>
            </div>
          </div>
          <span className="highlight-meta">
            {weather.wind.gust ? `Gusts up to ${Math.round(weather.wind.gust * (unit === "metric" ? 3.6 : 1))} ${unit === "metric" ? "km/h" : "mph"}` : "Steady winds"}
          </span>
        </div>

        {/* Humidity Card with Radial Gauge */}
        <div className="highlight-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <span className="highlight-title">Humidity</span>
          <div className="humidity-widget">
            <div className="circular-gauge">
              <svg className="gauge-svg">
                <defs>
                  <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00ff9d" />
                    <stop offset="100%" stopColor="#00f2ff" />
                  </linearGradient>
                </defs>
                <circle className="gauge-bg" cx="35" cy="35" r={radius} />
                <circle
                  className="gauge-fill"
                  cx="35"
                  cy="35"
                  r={radius}
                  style={{ strokeDashoffset: humidityStrokeOffset }}
                />
              </svg>
              <div className="gauge-label">{humidity}%</div>
            </div>
            <div>
              <div className="highlight-meta" style={{ fontWeight: 600, color: "#ffffff" }}>
                {humidity < 30 ? "Dry Air" : humidity <= 60 ? "Comfortable" : "Humid Air"}
              </div>
              <span className="highlight-meta">Dew point standard</span>
            </div>
          </div>
          <span className="highlight-meta">Condensation levels normal</span>
        </div>

        {/* Sunrise/Sunset with Curve Visualization */}
        <div className="highlight-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <span className="highlight-title">Sunrise & Sunset</span>
          <div className="sunpath-widget">
            <svg className="sunpath-svg" viewBox="0 0 100 50">
              <defs>
                <linearGradient id="sun-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(0, 242, 255, 0)" />
                  <stop offset="100%" stopColor="rgba(255, 190, 15, 0.4)" />
                </linearGradient>
              </defs>
              {/* Ground Horizon line */}
              <line x1="2" y1="48" x2="98" y2="48" className="horizon-line" />
              {/* Full arch path */}
              <path d="M 10 48 Q 50 15 90 48" className="sun-path-bg" />

              {/* Active path and glowing sun node */}
              {sunPos.visible && (
                <>
                  <path
                    d={`M 10 48 Q 50 15 90 48`}
                    className="sun-path-active"
                    strokeDasharray="125"
                    strokeDashoffset={125 - 125 * sunPos.progress}
                  />
                  <circle cx={sunPos.cx} cy={sunPos.cy} r="3.5" className="sun-node" />
                </>
              )}
            </svg>
          </div>
          <div className="sunpath-labels">
            <div>
              <div style={{ color: "var(--accent-gold)", fontWeight: 600 }}>Sunrise</div>
              <div>{sunriseTime}</div>
            </div>
            <div>
              <div style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>Sunset</div>
              <div>{sunsetTime}</div>
            </div>
          </div>
        </div>

        {/* Atmospheric Metrics */}
        <div className="highlight-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <span className="highlight-title">Atmosphere</span>
          <div className="extra-stats-grid">
            <div className="stat-row">
              <span className="stat-row-label">
                <span style={{ color: "var(--accent-cyan)" }}>👁</span> Visibility
              </span>
              <span className="stat-row-value">{getVisibilityString()}</span>
            </div>
            <div className="stat-row">
              <span className="stat-row-label">
                <span style={{ color: "var(--accent-teal)" }}>↓</span> Pressure
              </span>
              <span className="stat-row-value">{weather.main.pressure} hPa</span>
            </div>
          </div>
          <span className="highlight-meta">
            {weather.main.pressure > 1013 ? "High pressure system" : "Low pressure system"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Highlights;