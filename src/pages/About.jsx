const stack = [
  ["React 18", "Component UI, hooks (useState, useEffect, useContext, useMemo)."],
  ["React Router 6", "Client-side routes for /, /about and /contact."],
  ["Vite", "Dev server and production bundler."],
  ["Open-Meteo API", "Free REST API for live weather. No API key needed."],
  ["fetch + AbortController", "Async data loading with cancellation of stale requests."],
  ["localStorage", "Saves temperature unit, theme and last selected city."],
  ["Plain CSS", "CSS variables for theming; responsive grid and flexbox layout."],
];

export default function About() {
  return (
    <>
      <h1>About this app</h1>
      <p>
        Skyline is a client-side weather dashboard. Everything runs in your browser: it asks a
        public weather API for current conditions and remembers your settings on your device.
      </p>
      <h2>Build stack</h2>
      <ul className="stack">
        {stack.map(([name, desc]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{desc}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
