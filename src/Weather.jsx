import React from "react";

import "./Weather.css";

export default function Weather() {
  let weatherData = {
    city: "Paris",
    temperature: 24,
    description: "moderate rain",
    humidity: 87,
    wind: 7,
  };
  return (
    <div className="Weather">
      <header>
        <form className="search-form">
          <input
            type="search"
            placeholder="Enter a city..."
            required
            className="search-form-input"
          />
          <input type="submit" value="Search" className="search-form-button" />
        </form>
      </header>
      <main>
        <div className="weather-app-data">
          <div>
            <h1 className="weather-app-city">{weatherData.city}</h1>
            <p className="weather-app-details">
              <span>10:00, June 10th</span>
              <br />
              <span>{weatherData.description}</span>
              <br />
              Humidtiy: <span className="value">{weatherData.humidity}</span>,
              Wind: <span className="value">{weatherData.wind}</span>
            </p>
          </div>
          <div className="weather-app-temperature-container">
            <div id="icon">☀️</div>
            <div className="weather-app-temperature">
              {weatherData.temperature}
            </div>
            <div className="weather-app-unit">°C</div>
          </div>
        </div>
        <div className="weather-forecast">
          <div class="weather-forecast-day">
            <div class="weather-forecast-date">11 June</div>
            <div class="weather-forecast-icon">☁️</div>
            <div class="weather-forecast-temps">
              <div class="weather-forecast-temp">
                <strong>18°C</strong>
              </div>
              <div class="weather-forecast-temp">16°C</div>
            </div>
          </div>
        </div>
      </main>

      <footer>
        Coded by
        <a href="https://github.com/jellomoon" target="_blank">
          Mona Beyersdorf
        </a>
        , is
        <a href="https://github.com/jellomoon/Donnerwetter-App" target="_blank">
          open-sourced on GitHub
        </a>
        and
        <a href="https://donnerwetter.netlify.app/" target="_blank">
          hosted on Netlify
        </a>
      </footer>
    </div>
  );
}
