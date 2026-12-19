import { useState } from "react";
import { Link } from "react-router-dom";
import { Landmark, Menu, X, LogIn } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <Landmark size={26} />
          </div>

          <div>
            <span className="brand-name">BarangayConnect</span>
            <span className="brand-subtitle">
              Resident Services Portal
            </span>
          </div>
        </Link>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <a href="/#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>

          <a href="/#announcements" onClick={() => setMenuOpen(false)}>
            Announcements
          </a>

          <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>
            How It Works
          </a>

          <Link
            to="/login"
            className="btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            <LogIn size={18} />
            Resident Login
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;