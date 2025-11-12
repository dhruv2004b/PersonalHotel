import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Global CSS
import "./styles/variables.css";
import "./styles/index.css";

// Create root and render the App
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
