import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

import logo from "../../assets/images/medhistory-logo.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Authentication will be connected to the backend later.
    console.log("Login form submitted:", formData);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Section */}
        <section className="login-info">
          <Link to="/" className="login-brand">
            <img src={logo} alt="MedHistory AI Logo" />
            <span>
              MedHistory <strong>AI</strong>
            </span>
          </Link>

          <div className="login-info-content">
            <span className="login-tagline">YOUR HEALTH, ORGANIZED</span>

            <h1>
              Your Medical History,
              <span> All in One Place.</span>
            </h1>

            <p>
              Securely manage your medical records, prescriptions, and health
              reports. Access your health information whenever you need it.
            </p>

            <div className="login-benefits">
              <div className="login-benefit">
                <span className="benefit-icon">✓</span>
                <span>Organize medical records easily</span>
              </div>

              <div className="login-benefit">
                <span className="benefit-icon">✓</span>
                <span>Access your health history anytime</span>
              </div>

              <div className="login-benefit">
                <span className="benefit-icon">✓</span>
                <span>Keep important health documents together</span>
              </div>
            </div>
          </div>

          <p className="login-info-footer">
            Your health journey deserves better organization.
          </p>
        </section>

        {/* Right Section */}
        <section className="login-form-section">
          <div className="login-form-wrapper">
            <div className="login-mobile-brand">
              <img src={logo} alt="MedHistory AI Logo" />
              <span>
                MedHistory <strong>AI</strong>
              </span>
            </div>

            <div className="login-heading">
              <span className="login-welcome">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>Enter your details to access your medical records.</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-input-group">
                <label htmlFor="password">Password</label>

                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-form-options">
                <label className="remember-me">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password" className="forgot-password">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="login-submit-btn">
                Sign In <span>→</span>
              </button>
            </form>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <p className="register-prompt">
              Don't have an account?
              <Link to="/register"> Create an account</Link>
            </p>

            <p className="login-security-note">
              Your medical information deserves privacy and care.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
