import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Weather" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <span className="navbar__brand">Skyline</span>
        <nav aria-label="Main">
          <ul className="navbar__links">
            {links.map(({ to, label }) => (
              <li key={to}>
                {/* NavLink swaps routes client-side: no full page reload */}
                <NavLink to={to} end className={({ isActive }) => (isActive ? "active" : "")}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
