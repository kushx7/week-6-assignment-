import { CITIES, DEFAULT_CITY_ID } from "../data/cities.js";
import { useSettings } from "../context/SettingsContext.jsx";
import useWeather from "../hooks/useWeather.js";
import CitySelect from "../components/CitySelect.jsx";
import SettingsToggles from "../components/SettingsToggles.jsx";
import WeatherCard from "../components/WeatherCard.jsx";

export default function Home() {
  const { cityId, setCityId, unit } = useSettings();

  // Fall back to the default if a stale/invalid id is in localStorage.
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES.find((c) => c.id === DEFAULT_CITY_ID);

  // Fetches on first mount, and again whenever the city changes.
  const weather = useWeather(city);

  return (
    <>
      <h1>Current weather</h1>
      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <SettingsToggles />
      </div>
      <WeatherCard city={city} weather={weather} unit={unit} />
    </>
  );
}
