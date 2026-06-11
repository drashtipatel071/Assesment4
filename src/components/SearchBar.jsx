import React from "react";

function SearchBar({
  city,
  setCity,
  unit,
  toggleUnit,
  searchWeather,
  recentSearches,
  onSelectRecent,
  onMyLocation
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchWeather();
    }
  };

  return (
    <div className="search-controls">
      <div className="search-box">
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Search city (e.g. London, Tokyo)..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="search-icon-btn" onClick={searchWeather} aria-label="Search">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              height="20"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>

        {/* GPS location fetcher */}
        <button
          className="control-btn"
          onClick={onMyLocation}
          title="Detect Current Location"
          aria-label="Use Current Location"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            height="20"
            width="20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="22" y1="12" x2="18" y2="12"></line>
            <line x1="6" y1="12" x2="2" y2="12"></line>
            <line x1="12" y1="6" x2="12" y2="2"></line>
            <line x1="12" y1="22" x2="12" y2="18"></line>
          </svg>
        </button>

        {/* Celsius/Fahrenheit Unit Toggle */}
        <button
          className="control-btn"
          onClick={toggleUnit}
          title={`Switch to ${unit === "metric" ? "Fahrenheit" : "Celsius"}`}
          aria-label="Toggle Temperature Unit"
        >
          {unit === "metric" ? "°C" : "°F"}
        </button>
      </div>

      {recentSearches && recentSearches.length > 0 && (
        <div className="recent-searches">
          <span className="recent-label">Recents:</span>
          {recentSearches.map((searchItem, idx) => (
            <button
              key={`${searchItem}-${idx}`}
              className="recent-badge"
              onClick={() => onSelectRecent(searchItem)}
            >
              {searchItem}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;