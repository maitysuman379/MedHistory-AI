import "./HowItWorksSection.css";

/**
 * Steps explaining the basic MedHistory AI user journey.
 * This content is illustrative and does not imply that these
 * application features are already functional.
 */
const WORKFLOW_STEPS = [
  {
    id: 1,
    number: "01",
    icon: "👤",
    title: "Create Your Account",
    description:
      "Get started by creating your personal account and setting up your healthcare profile.",
  },
  {
    id: 2,
    number: "02",
    icon: "📤",
    title: "Upload Medical Records",
    description:
      "Bring your prescriptions, laboratory reports, and other medical documents together.",
  },
  {
    id: 3,
    number: "03",
    icon: "🧠",
    title: "Get AI-Powered Insights",
    description:
      "Explore AI-assisted summaries to better understand and organize your medical information.",
  },
  {
    id: 4,
    number: "04",
    icon: "❤️",
    title: "Manage Your Health",
    description:
      "Access your organized medical history whenever you need your health information.",
  },
];

const HowItWorksSection = () => {
  return (
    <section
      className="how-it-works-section"
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <div className="how-it-works-container">
        {/* Section heading */}
        <div className="how-it-works-header">
          <span className="how-it-works-eyebrow">SIMPLE PROCESS</span>

          <h2 id="how-it-works-heading">
            How <span>MedHistory AI</span> Works
          </h2>

          <p>
            Managing your medical history doesn't have to be complicated. Get
            started with a simple process designed to keep your healthcare
            information organized.
          </p>
        </div>

        {/* Four-step workflow */}
        <div className="workflow-grid">
          {WORKFLOW_STEPS.map((step, index) => (
            <article className="workflow-step" key={step.id}>
              {/* Step number and connecting line */}
              <div className="workflow-step-top">
                <span className="workflow-number">{step.number}</span>

                {index !== WORKFLOW_STEPS.length - 1 && (
                  <span className="workflow-connector" aria-hidden="true" />
                )}
              </div>

              {/* Step icon */}
              <div className="workflow-icon">
                <span aria-hidden="true">{step.icon}</span>
              </div>

              {/* Step information */}
              <div className="workflow-content">
                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting message */}
        <div className="workflow-bottom">
          <span className="workflow-bottom-icon">✨</span>

          <p>One organized platform. A clearer view of your medical history.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
