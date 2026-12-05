import { describeCode, moodFor, toDisplayTemp } from "../utils/weather.js";

export default function WeatherCard({ city, weather, unit }) {
  const { data, loading, error } = weather;

  if (error) {
    return (
      <section className="card card--error" role="alert">
        <h2>Couldn’t load weather for {city.name}</h2>
        <p>{error}. Check your connection and pick the city again.</p>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="card card--loading" aria-busy="true">
        <p>Loading weather for {city.name}…</p>
      </section>
    );
  }

  const mood = moodFor(data.code, data.isDay);

  return (
    <section
      className={`card mood-${mood} ${loading ? "is-refreshing" : ""}`}
      aria-live="polite"
      aria-busy={loading}
    >
      <h2 className="card__city">{city.name}</h2>
      <p className="card__conditions">{describeCode(data.code)}</p>
      <p className="card__temp">
        {toDisplayTemp(data.tempC, unit)}
        <span>°{unit}</span>
      </p>

      <dl className="card__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{data.humidity}%</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>
            {toDisplayTemp(data.feelsLikeC, unit)}°{unit}
          </dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(data.windKmh)} km/h</dd>
        </div>
      </dl>
    </section>
  );
}
