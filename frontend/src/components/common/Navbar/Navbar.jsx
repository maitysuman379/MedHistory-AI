import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../../assets/images/medhistory-logo.png";

/**
 * Navbar Component
 *
 * Responsibilities:
 * - Display the official MedHistory AI branding.
 * - Provide primary landing page navigation.
 * - Provide Login and Get Started actions.
 * - Support responsive mobile navigation.
 * - Improve keyboard accessibility.
 */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  // Tracks the mobile navigation menu state.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Closes the mobile menu.
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close the menu when the Escape key is pressed.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Official MedHistory AI Brand */}
        <a
          href="#home"
          className="navbar-brand"
          aria-label="MedHistory AI Home"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="MedHistory AI Logo"
            className="navbar-brand-logo"
          />

          <span className="navbar-brand-text">
            MedHistory <span>AI</span>
          </span>
        </a>

        {/* Primary Navigation */}
        <nav
          id="navbar-navigation"
          className={`navbar-navigation ${
            isMenuOpen ? "navbar-navigation-open" : ""
          }`}
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar-link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          {/* Mobile Navigation Actions */}
          <div className="navbar-mobile-actions">
            <a href="/login" className="navbar-login" onClick={closeMenu}>
              Login
            </a>

            <a href="/register" className="navbar-cta" onClick={closeMenu}>
              Get Started
            </a>
          </div>
        </nav>

        {/* Desktop Navigation Actions */}
        <div className="navbar-actions">
          <a href="/login" className="navbar-login">
            Login
          </a>

          <a href="/register" className="navbar-cta">
            Get Started
          </a>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          type="button"
          className={`navbar-menu-toggle ${
            isMenuOpen ? "navbar-menu-active" : ""
          }`}
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="navbar-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
