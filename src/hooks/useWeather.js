import { useState, useEffect } from "react";

const API = "https://api.open-meteo.com/v1/forecast";

/**
 * Fetches current weather for a city. Re-runs only when the city's
 * coordinates change. Cleanup aborts stale requests so a fast
 * city switch can never display the previous city's data.
 */
export default function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const { lat, lon } = city;

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const url =
      `${API}?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,is_day` +
      `&timezone=auto`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Weather service returned ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const c = json.current;
        setState({
          loading: false,
          error: null,
          data: {
            tempC: c.temperature_2m,
            feelsLikeC: c.apparent_temperature,
            humidity: c.relative_humidity_2m,
            windKmh: c.wind_speed_10m,
            code: c.weather_code,
            isDay: c.is_day === 1,
            time: c.time,
          },
        });
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // ignore cancelled requests
        setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
  }, [lat, lon]);

  return state;
}
