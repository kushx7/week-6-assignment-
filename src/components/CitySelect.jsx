import { CITIES } from "../data/cities.js";

// Controlled <select>: the value always comes from props.
export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city">City</label>
      <select id="city" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}, {c.country}
          </option>
        ))}
      </select>
    </div>
  );
}
