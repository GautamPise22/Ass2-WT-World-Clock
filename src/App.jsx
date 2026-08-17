import { useState } from "react";

import AnalogClock from "./component/AnalogClock";
import DigitalClock from "./component/DigitalClock";
import WorldClock from "./component/WorldClock";
import Alarm from "./component/Alarm";
import { getLocalTimeZone } from "./timeUtils";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [primaryZone, setPrimaryZone] = useState(getLocalTimeZone());

  return (
    <div className={darkMode ? "app dark-theme" : "app"}>
      <nav className="navbar navbar-expand-lg navbar-dark app-navbar shadow-sm sticky-top">
        <div className="container">
          <span className="navbar-brand fw-bold d-flex align-items-center gap-2">
            <span className="brand-icon" aria-hidden="true">🕒</span>
            World Clock Dashboard Pro
          </span>
          <button
            className="btn theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            type="button"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      <section className="dashboard-header">
        <h1>Real-Time Global Clock System</h1>
        <p>
          Monitor worldwide time zones, manage alarms and control your personalized clock dashboard.
        </p>
      </section>

      <div className="container">
        <div className="row g-4 mt-2">
          <div className="col-lg-5">
            <div className="dashboard-card shadow h-100">
              <AnalogClock zone={primaryZone} />
            </div>
          </div>
          <div className="col-lg-7">
            <DigitalClock zone={primaryZone} onZoneChange={setPrimaryZone} />
          </div>
        </div>

        <WorldClock />
        <Alarm />
      </div>

      <footer className="dashboard-footer">
        <p>&copy; 2026 World Clock Dashboard Pro | React + Vite + Bootstrap</p>
      </footer>
    </div>
  );
}

export default App;
