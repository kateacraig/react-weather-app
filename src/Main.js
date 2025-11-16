import React from "react";
import "./Main.css";

export default function Main() {
  return (
    <div className="weather-app-data">
      <div>
        <h1 className="weather-app-city" id="city">
          Johnson City
        </h1>
        <p className="weather-app-details">
          <span id="time">6:10</span>, <span id="description">Windy</span>
          <br />
          Humidity:{" "}
          <span className="humidity" id="humidity">
            10
          </span>
          , Wind:
          <span className="wind-speed" id="wind">
            5
          </span>
        </p>
      </div>
      <div className="weather-app-temperature-container">
        <div id="icon"></div>
        <div className="weather-app-temperature" id="temperature">
          12
        </div>
        <div className="weather-app-unit">°F</div>
      </div>
    </div>
  );
}
