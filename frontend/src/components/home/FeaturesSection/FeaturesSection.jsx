import "./FeaturesSection.css";

/**
 * Features displayed on the MedHistory AI landing page.
 * Keeping the content in an array makes the section easier to maintain.
 */
const FEATURES = [
  {
    id: 1,
    icon: "📁",
    title: "Smart Medical Records",
    description:
      "Store and manage your medical history, prescriptions, and health documents in one organized place.",
  },
  {
    id: 2,
    icon: "🧠",
    title: "AI-Powered Health Insights",
    description:
      "Understand your medical information more easily with AI-assisted analysis and meaningful insights.",
  },
  {
    id: 3,
    icon: "📋",
    title: "Prescription Management",
    description:
      "Keep your medical prescriptions organized and access your previous records whenever you need them.",
  },
  {
    id: 4,
    icon: "📊",
    title: "Health Reports Tracking",
    description:
      "Organize laboratory reports, test results, and other health documents in one convenient location.",
  },
  {
    id: 5,
    icon: "🛡️",
    title: "Secure Data Management",
    description:
      "Manage your personal medical information through a privacy-focused healthcare platform.",
  },
  {
    id: 6,
    icon: "⏱️",
    title: "Easy Access Anytime",
    description:
      "Find and access your medical documents conveniently whenever you need your health information.",
  },
];

const FeaturesSection = () => {
  return (
    <section
      className="features-section"
      id="features"
      aria-labelledby="features-heading"
    >
      <div className="features-container">
        {/* Section heading and introductory text */}
        <div className="features-header">
          <span className="features-eyebrow">PLATFORM FEATURES</span>

          <h2 id="features-heading">
            Everything You Need to Manage Your <span>Health Records</span>
          </h2>

          <p>
            A smarter and more organized way to manage your medical information,
            understand your health history, and keep everything accessible in
            one place.
          </p>
        </div>

        {/* Feature cards */}
        <div className="features-grid">
          {FEATURES.map((feature) => (
            <article className="feature-card" key={feature.id}>
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <span className="feature-card-accent" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
