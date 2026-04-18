import { Link } from "react-router-dom";
import { useState } from "react";
import "./topnav.css";

export default function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="topnav">
      <div className="topnav-container">
        <div className="topnav-brand">
          <Link to="/">Realtime Stress and Fatigue Detection</Link>
        </div>

        <button
          className="topnav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <ul className={`topnav-links ${open ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          </li>
          <li>
            <Link to="/signup" className="nav-cta" onClick={() => setOpen(false)}>
              Sign Up
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
