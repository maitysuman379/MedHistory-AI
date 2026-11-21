import "./AboutSection.css";

/**
 * Core values represent the design principles behind MedHistory AI.
 */
const CORE_VALUES = [
  {
    id: 1,
    icon: "🔒",
    title: "Privacy First",
    description:
      "Respecting the privacy and confidentiality of personal healthcare information.",
  },
  {
    id: 2,
    icon: "♿",
    title: "Accessibility",
    description: "Making medical information easier to access and understand.",
  },
  {
    id: 3,
    icon: "📂",
    title: "Organization",
    description:
      "Keeping important medical documents structured and organized.",
  },
  {
    id: 4,
    icon: "💡",
    title: "Innovation",
    description:
      "Exploring intelligent technology to improve medical record management.",
  },
];

const AboutSection = () => {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about-container">
        {/* Main About content and visual */}
        <div className="about-main">
          {/* Left content */}
          <div className="about-content">
            <span className="about-eyebrow">ABOUT MEDHISTORY AI</span>

            <h2 id="about-heading">
              Making Healthcare Information{" "}
              <span>Smarter and More Accessible</span>
            </h2>

            <p className="about-description">
              MedHistory AI is an AI-powered healthcare records management
              platform designed to help people organize, manage, and better
              understand their medical history in one convenient place.
            </p>

            <p className="about-description">
              From prescriptions and laboratory reports to other important
              medical documents, our goal is to make healthcare information
              easier to manage and access whenever it is needed.
            </p>

            {/* Mission and vision */}
            <div className="about-purpose">
              <article className="purpose-item">
                <div className="purpose-icon">🎯</div>

                <div>
                  <h3>Our Mission</h3>

                  <p>
                    To simplify medical record management through organized
                    information and intelligent technology.
                  </p>
                </div>
              </article>

              <article className="purpose-item">
                <div className="purpose-icon">🌍</div>

                <div>
                  <h3>Our Vision</h3>

                  <p>
                    A future where people can access and understand their
                    medical history more conveniently.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* Right-side illustrative visual */}
          <div
            className="about-visual"
            aria-label="Illustration of an organized digital healthcare records platform"
            role="img"
          >
            <div className="about-visual-glow" />

            <div className="about-visual-card">
              <div className="about-visual-header">
                <div className="about-visual-brand">
                  <span className="about-brand-symbol">✚</span>
                  <span>MedHistory AI</span>
                </div>

                <span className="about-status">
                  <span className="status-dot" />
                  Smart Healthcare
                </span>
              </div>

              <div className="about-visual-title">
                <span>YOUR HEALTHCARE</span>
                <h3>All Your Records, One Place.</h3>
                <p>A clearer way to organize your medical information.</p>
              </div>

              {/* Illustrative medical document cards */}
              <div className="about-document-list">
                <div className="about-document">
                  <div className="document-icon prescription-icon">Rx</div>

                  <div className="document-info">
                    <strong>Prescriptions</strong>
                    <span>Medical documents</span>
                  </div>

                  <span className="document-check">✓</span>
                </div>

                <div className="about-document">
                  <div className="document-icon report-icon">▤</div>

                  <div className="document-info">
                    <strong>Lab Reports</strong>
                    <span>Test results</span>
                  </div>

                  <span className="document-check">✓</span>
                </div>

                <div className="about-document">
                  <div className="document-icon history-icon">♡</div>

                  <div className="document-info">
                    <strong>Medical History</strong>
                    <span>Health information</span>
                  </div>

                  <span className="document-check">✓</span>
                </div>
              </div>

              <div className="about-ai-note">
                <div className="about-ai-icon">✦</div>

                <div>
                  <strong>AI-Powered Organization</strong>
                  <span>
                    Designed to make information easier to understand.
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative floating element */}
            <div className="about-floating-element">
              <span>✦</span>
              Intelligent Healthcare
            </div>
          </div>
        </div>

        {/* Core values */}
        <div className="about-values">
          <div className="about-values-header">
            <span>WHAT GUIDES US</span>
            <h3>Our Core Values</h3>
          </div>

          <div className="about-values-grid">
            {CORE_VALUES.map((value) => (
              <article className="about-value-card" key={value.id}>
                <div className="about-value-icon" aria-hidden="true">
                  {value.icon}
                </div>

                <h4>{value.title}</h4>

                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
