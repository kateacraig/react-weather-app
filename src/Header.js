import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <div>
      <form className="search-form" id="search-form">
        <input
          type="search"
          placeholder="Enter a city.."
          id="search-input"
          required
          className="search-form-input"
          id="search-input"
        />
        <button type="submit" id="search-button" className="search-form-button">
          Search
        </button>
      </form>
    </div>
  );
}
