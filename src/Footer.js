import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      This project was coded by
      <a href="https://github.com/kateacraig" target="_blank" rel="noreferrer">
        {" "}
        Kate Craig{" "}
      </a>
      and{" "}
      <a
        href="https://github.com/kateacraig/react-weather-app"
        target="_blank"
        rel="noreferrer"
      >
        is open-sourced on GitHub{" "}
      </a>
      and is{" "}
      <a
        href="https://weatherapp-shecodes-katecraig.netlify.app/"
        target="_blank"
        rel="noreferrer"
      >
        hosted on Netlify
      </a>
    </footer>
  );
}
