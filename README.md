# Skyline Weather

A responsive, multi-page weather app built with React, React Router and Vite.
It fetches live weather from a public REST API and saves your preferences in `localStorage`.

## Features

- **Routing** (React Router): `/` weather dashboard, `/about` build stack, `/contact` accessible form.
  A shared `<Navbar>` uses `<NavLink>` so navigation never reloads the page.
- **Live weather**: fetches the default city on mount (`useEffect`) and refetches whenever the
  `<select>` changes. Shows temperature, humidity and conditions (plus feels-like and wind).
- **Persistent settings** (`localStorage`): temperature unit (°C/°F), theme (light/dark) and last
  selected city survive refreshes and restarts.
- **Contact form**: `Name`, `Email` and `Message` (`<textarea>`) each with a paired
  `<label htmlFor>`, plus validation and accessible error messages. No backend; it only shows a confirmation.

## API choice: Open-Meteo

I used [Open-Meteo](https://open-meteo.com/) (`https://api.open-meteo.com/v1/forecast`) because:

- it is free for non-commercial use and **needs no API key**, so the project runs immediately
  after `npm install` and no secrets can leak into the repo;
- it supports CORS, so it works directly from the browser;
- it returns temperature, relative humidity and a weather code (mapped to text such as "Light rain"
  in `src/utils/weather.js`).

Cities are defined with fixed latitude/longitude in `src/data/cities.js`.

### Environment variables

None required.

*(If you prefer OpenWeatherMap, create `.env` with `VITE_OWM_KEY=your_key` and change the URL and
response mapping in `src/hooks/useWeather.js`. Never commit `.env`; it is git-ignored.)*

## Local setup

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

## Project structure

```
src/
├── main.jsx                  # entry: BrowserRouter + SettingsProvider
├── App.jsx                   # Navbar + <Routes>
├── index.css                 # theme variables + responsive styles
├── components/
│   ├── Navbar.jsx
│   ├── CitySelect.jsx        # controlled <select>
│   ├── SettingsToggles.jsx   # unit + theme buttons
│   └── WeatherCard.jsx       # loading / error / data states
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── context/SettingsContext.jsx   # unit, theme, city (persisted)
├── hooks/
│   ├── useLocalStorage.js        # useState synced with localStorage
│   └── useWeather.js             # fetch + AbortController cleanup
├── data/cities.js
└── utils/weather.js              # weather code text, mood, °C→°F
```

## Avoiding infinite render loops

- `useWeather` depends only on the primitive values `lat` and `lon`, never on an object or function
  recreated each render.
- Fetch results are stored with `setState` inside the async callback, not during render.
- The effect cleanup aborts in-flight requests, which also prevents stale data from overwriting a newer city.
- `useLocalStorage` reads storage once through a lazy initializer and writes only when its value changes.
- Temperature is fetched in °C once and converted client-side, so toggling units does not trigger a network call.

## Deploying

`npm run build`, then upload `dist/` to any static host. For `BrowserRouter` routes such as
`/about` to work on refresh, configure the host to serve `index.html` for unknown paths
(Netlify: `/* /index.html 200` in `public/_redirects`).
