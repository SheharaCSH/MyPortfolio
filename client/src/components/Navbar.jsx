import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import { request } from "../api.js";
import Logo from "./Logo.jsx";
import { navLinks } from "../data/content.js";
import "./Navbar.css";

// Site-wide navigation. Tracks its own open/closed state for the
// mobile menu; on desktop the links are always visible via CSS.
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await request("/auth/signout");
    } catch {
      // ignore: we clear the local login either way
    }
    signOut();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className={`menu-icon ${isMenuOpen ? "is-open" : ""}`} />
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links ${isMenuOpen ? "is-open" : ""}`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link is-active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
                 {isAdmin && (
         <NavLink to="/messages" onClick={closeMenu} className="nav-link">
           Messages
         </NavLink>
       )}
                    {user ? (
            <button
              type="button"
              className="nav-link"
              onClick={handleSignOut}
              style={{ background: "none", border: "none", cursor: "pointer", font: "inherit" }}
            >
              Sign Out ({user.name})
            </button>
          ) : (
            <>
              <NavLink to="/signin" onClick={closeMenu} className="nav-link">
                Sign In
              </NavLink>
              <NavLink to="/signup" onClick={closeMenu} className="nav-link">
                Sign Up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
