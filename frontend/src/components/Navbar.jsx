import React from "react";
import { Link } from "react-router-dom";

import "./Navbar.css";

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <nav className="book-nav">
      <div className="nav-inner">
        {/* BRAND LOGO */}
        <Link to="/" className="brand" style={{ textDecoration: "none" }}>
          <div className="seal" aria-hidden="true">
            ✶
          </div>
          <div className="brand-title">
            <strong>Cookentory</strong>
            <span>Recipe Library • The Book of Meals</span>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="nav-controls">
          <div className="links">
            <Link to="/" className="nav-link">
              Menu
            </Link>
            <Link to="/inventory" className="nav-link">
              Pantry
            </Link>
            <Link to="/library" className="nav-link">
              Library
            </Link>
          </div>

          {/* DARK MODE TOGGLE */}
          <button
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
