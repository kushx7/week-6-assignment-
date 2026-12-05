import { useSettings } from "../context/SettingsContext.jsx";

export default function SettingsToggles() {
  const { unit, theme, toggleUnit, toggleTheme } = useSettings();

  return (
    <div className="toggles">
      <button
        type="button"
        className="toggle"
        onClick={toggleUnit}
        aria-label={`Temperature unit: ${unit === "C" ? "Celsius" : "Fahrenheit"}. Switch unit.`}
      >
        °{unit}
      </button>
      <button
        type="button"
        className="toggle"
        onClick={toggleTheme}
        aria-pressed={theme === "dark"}
      >
        {theme === "dark" ? "Dark" : "Light"} mode
      </button>
    </div>
  );
}
