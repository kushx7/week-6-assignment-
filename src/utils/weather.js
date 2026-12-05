// WMO weather interpretation codes used by Open-Meteo.
const CODES = {
  0: "Clear sky",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Freezing fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  56: "Freezing drizzle",
  57: "Heavy freezing drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Light showers",
  81: "Showers",
  82: "Violent showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Severe thunderstorm with hail",
};

export const describeCode = (code) => CODES[code] ?? "Unknown conditions";

// Group codes into a mood used to tint the weather card.
export function moodFor(code, isDay) {
  if (code === 0 || code === 1) return isDay ? "sunny" : "night";
  if (code === 2 || code === 3 || code === 45 || code === 48) return "cloudy";
  if (code >= 71 && code <= 86) return "snow";
  if (code >= 95) return "storm";
  return "rain";
}

export const toDisplayTemp = (tempC, unit) =>
  Math.round(unit === "F" ? (tempC * 9) / 5 + 32 : tempC);
