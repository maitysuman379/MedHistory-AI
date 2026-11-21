import "./HeroSection.css";

/**
 * HeroSection Component
 *
 * Purpose:
 * Introduces MedHistory AI and communicates its
 * primary value proposition to website visitors.
 *
 * Layout:
 * - Left: Headline, description and CTA buttons.
 * - Right: Illustrative medical dashboard preview.
 *
 * Note:
 * The dashboard preview is currently static UI.
 * It does not display real patient information.
 */

const HeroSection = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        {/* =====================================
            LEFT: HERO CONTENT
        ====================================== */}

        <div className="hero-content">
          {/* Platform Badge */}
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            AI-Powered Healthcare Platform
          </div>

          {/* Main Heading */}
          <h1 className="hero-heading">
            Your Complete Medical History,
            <span> Smarter with AI.</span>
          </h1>

          {/* Description */}
          <p className="hero-description">
            Keep your prescriptions, medical reports, and health records
            organized in one secure place. Let AI help you understand your
            medical history and make more informed healthcare decisions.
          </p>

          {/* Call To Action Buttons */}
          <div className="hero-actions">
            <a href="/register" className="hero-primary-btn">
              Get Started
              <span aria-hidden="true">→</span>
            </a>

            <a href="#features" className="hero-secondary-btn">
              Explore Features
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-icon">✓</span>
              Secure Record Management
            </div>

            <div className="hero-trust-item">
              <span className="hero-trust-icon">✓</span>
              AI-Powered Insights
            </div>
          </div>
        </div>

        {/* =====================================
            RIGHT: DASHBOARD PREVIEW
        ====================================== */}

        <div className="hero-visual">
          {/* Background Decoration */}
          <div className="hero-visual-glow"></div>

          {/* Dashboard Window */}
          <div className="hero-dashboard">
            {/* Dashboard Header */}
            <div className="hero-dashboard-header">
              <div>
                <span className="hero-dashboard-label">HEALTH OVERVIEW</span>

                <h2>Medical Dashboard</h2>
              </div>

              <div className="hero-dashboard-status">
                <span></span>
                AI Active
              </div>
            </div>

            {/* Patient Summary */}
            <div className="hero-patient-card">
              <div className="hero-patient-avatar">P</div>

              <div className="hero-patient-info">
                <span>Patient Overview</span>
                <strong>Personal Health Profile</strong>
              </div>

              <span className="hero-patient-tag">Protected</span>
            </div>

            {/* Medical Records Statistics */}
            <div className="hero-stats-grid">
              <div className="hero-stat-card">
                <div className="hero-stat-icon hero-stat-blue">+</div>

                <span>Medical Records</span>
                <strong>24</strong>
                <small>Organized documents</small>
              </div>

              <div className="hero-stat-card">
                <div className="hero-stat-icon hero-stat-teal">✓</div>

                <span>Reports</span>
                <strong>12</strong>
                <small>Stored securely</small>
              </div>
            </div>

            {/* AI Insight Card */}
            <div className="hero-ai-card">
              <div className="hero-ai-header">
                <div className="hero-ai-icon">✦</div>

                <div>
                  <span>MEDHISTORY AI</span>
                  <strong>AI Health Insights</strong>
                </div>

                <span className="hero-ai-badge">Preview</span>
              </div>

              <p>
                Your medical documents are organized in one place. Review your
                health history with a clearer overview.
              </p>

              <div className="hero-ai-footer">
                <span className="hero-ai-indicator"></span>
                Sample dashboard preview
              </div>
            </div>

            {/* Recent Records */}
            <div className="hero-recent-records">
              <div className="hero-recent-header">
                <strong>Recent Records</strong>
                <span>View all</span>
              </div>

              <div className="hero-record-item">
                <div className="hero-record-icon">▤</div>

                <div className="hero-record-info">
                  <strong>Blood Test Report</strong>
                  <span>Laboratory Report</span>
                </div>

                <span className="hero-record-date">12 Nov</span>
              </div>

              <div className="hero-record-item">
                <div className="hero-record-icon">▤</div>

                <div className="hero-record-info">
                  <strong>Doctor Prescription</strong>
                  <span>Medical Document</span>
                </div>

                <span className="hero-record-date">08 Nov</span>
              </div>
            </div>
          </div>

          {/* Floating AI Decoration */}
          <div className="hero-floating-card">
            <span className="hero-floating-icon">✦</span>

            <div>
              <strong>AI-Powered</strong>
              <span>Health Organization</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
