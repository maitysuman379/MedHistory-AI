import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

import logo from "../../assets/images/medhistory-logo.png";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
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

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.agreeTerms) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    // Backend registration will be integrated later.
    console.log("Registration form submitted:", formData);
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Left Information Section */}
        <section className="register-info">
          <Link to="/" className="register-brand">
            <img src={logo} alt="MedHistory AI Logo" />
            <span>
              MedHistory <strong>AI</strong>
            </span>
          </Link>

          <div className="register-info-content">
            <span className="register-tagline">START YOUR HEALTH JOURNEY</span>

            <h1>
              Take Control of
              <span> Your Health History.</span>
            </h1>

            <p>
              Create your personal health space and keep your prescriptions,
              medical reports, and health records organized in one secure
              platform.
            </p>

            <div className="register-benefits">
              <div className="register-benefit">
                <span className="register-benefit-icon">✓</span>
                <span>One place for all your medical records</span>
              </div>

              <div className="register-benefit">
                <span className="register-benefit-icon">✓</span>
                <span>Easy access to your medical history</span>
              </div>

              <div className="register-benefit">
                <span className="register-benefit-icon">✓</span>
                <span>Better organization of health documents</span>
              </div>
            </div>
          </div>

          <p className="register-info-footer">
            Better organized records. Better informed healthcare.
          </p>
        </section>

        {/* Right Registration Form */}
        <section className="register-form-section">
          <div className="register-form-wrapper">
            <div className="register-mobile-brand">
              <img src={logo} alt="MedHistory AI Logo" />
              <span>
                MedHistory <strong>AI</strong>
              </span>
            </div>

            <div className="register-heading">
              <span className="register-welcome">GET STARTED</span>

              <h2>Create your account</h2>

              <p>Fill in your details to get started with MedHistory AI.</p>
            </div>

            <form onSubmit={handleSubmit} className="register-form">
              {/* Full Name */}
              <div className="register-input-group">
                <label htmlFor="fullName">Full Name</label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className="register-input-group">
                <label htmlFor="registerEmail">Email Address</label>

                <input
                  type="email"
                  id="registerEmail"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Phone */}
              <div className="register-input-group">
                <label htmlFor="phone">Phone Number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  title="Enter a valid 10-digit phone number"
                  required
                />
              </div>

              {/* Password */}
              <div className="register-input-group">
                <label htmlFor="registerPassword">Password</label>

                <div className="register-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="registerPassword"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="register-input-group">
                <label htmlFor="confirmPassword">Confirm Password</label>

                <div className="register-password-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Terms and Conditions */}
              <label className="register-terms">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  required
                />

                <span>
                  I agree to the <Link to="/terms">Terms & Conditions</Link> and{" "}
                  <Link to="/privacy">Privacy Policy</Link>.
                </span>
              </label>

              {/* Submit Button */}
              <button type="submit" className="register-submit-btn">
                Create Account <span>→</span>
              </button>
            </form>

            <div className="register-divider">
              <span>OR</span>
            </div>

            <p className="register-login-prompt">
              Already have an account?
              <Link to="/login"> Sign in</Link>
            </p>

            <p className="register-security-note">
              Your health information deserves privacy and care.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Register;
