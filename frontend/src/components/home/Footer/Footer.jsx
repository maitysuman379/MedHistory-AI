import "./Footer.css";
import medHistoryLogo from "../../../assets/images/medhistory-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ];

  const platformLinks = [
    { label: "Login", href: "/login" },
    { label: "Get Started", href: "/register" },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Brand Information */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img src={medHistoryLogo} alt="MedHistory AI Logo" />
            <span>MedHistory AI</span>
          </a>

          <p className="footer-description">
            Your health records, organized intelligently. MedHistory AI helps
            you manage medical documents and understand your health information
            in one place.
          </p>

          <div className="footer-brand-tagline">
            Smarter Healthcare. Better Organization.
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="footer-links-group">
          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Platform Links */}
        <div className="footer-links-group">
          <h3>Our Platform</h3>

          <ul>
            {platformLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Information</h3>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">📍</span>
            <p>Haldia, West Bengal, India</p>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">✉️</span>
            <p>devsuman.in@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© {currentYear} MedHistory AI. All rights reserved.</p>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
