import React from "react";

function Loader() {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p className="loader-text">Retrieving Atmosphere</p>
    </div>
  );
}

export default Loader;