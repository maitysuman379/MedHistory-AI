import { useState } from "react";

import "./ContactSection.css";

/**
 * Contact information displayed on the landing page.
 * Add verified official contact details when they become available.
 */
const CONTACT_DETAILS = [
  {
    id: 1,
    icon: "✉",
    label: "Email",
    value: "Contact details coming soon",
  },
  {
    id: 2,
    icon: "📍",
    label: "Location",
    value: "Haldia, West Bengal, India",
  },
  {
    id: 3,
    icon: "💬",
    label: "Enquiries",
    value: "Send us a message using the form",
  },
];

const INITIAL_FORM_DATA = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const ContactSection = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formStatus, setFormStatus] = useState("");

  /**
   * Update the corresponding form field whenever the user types.
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    // Clear the previous status when the user edits the form.
    if (formStatus) {
      setFormStatus("");
    }
  };

  /**
   * The contact form is currently frontend-only.
   * No message is sent or stored until a backend is connected.
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    setFormStatus(
      "Thank you for your interest! Contact submission is not available yet.",
    );
  };

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">
        {/* Section heading */}
        <div className="contact-header">
          <span className="contact-eyebrow">CONTACT US</span>

          <h2 id="contact-heading">
            Let's Start a <span>Conversation</span>
          </h2>

          <p>
            Have questions or feedback about MedHistory AI? We'd love to hear
            from you.
          </p>
        </div>

        {/* Contact information and form */}
        <div className="contact-content">
          {/* Left contact information panel */}
          <div className="contact-info-panel">
            <div className="contact-info-top">
              <span className="contact-info-label">GET IN TOUCH</span>

              <h3>We'd Love to Hear From You</h3>

              <p>
                Whether you have a question, suggestion, or want to learn more
                about our platform, feel free to reach out.
              </p>
            </div>

            {/* Contact detail items */}
            <div className="contact-details-list">
              {CONTACT_DETAILS.map((detail) => (
                <div className="contact-detail-item" key={detail.id}>
                  <div className="contact-detail-icon">{detail.icon}</div>

                  <div className="contact-detail-text">
                    <span>{detail.label}</span>
                    <p>{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative visual */}
            <div className="contact-info-decoration">
              <span>✦</span>
              <span>✚</span>
              <span>✧</span>
            </div>

            <div className="contact-info-footer">
              MedHistory AI — Smarter Healthcare Records
            </div>
          </div>

          {/* Right contact form */}
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <h3>Send Us a Message</h3>

              <p>Fill in the details below and let us know how we can help.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Full name */}
              <div className="contact-form-group">
                <label htmlFor="contact-full-name">
                  Full Name <span>*</span>
                </label>

                <input
                  type="text"
                  id="contact-full-name"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className="contact-form-group">
                <label htmlFor="contact-email">
                  Email Address <span>*</span>
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Subject */}
              <div className="contact-form-group">
                <label htmlFor="contact-subject">
                  Subject <span>*</span>
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is this regarding?"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Message */}
              <div className="contact-form-group">
                <label htmlFor="contact-message">
                  Your Message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Submission status */}
              {formStatus && (
                <p className="contact-form-status" role="status">
                  {formStatus}
                </p>
              )}

              {/* Submit button */}
              <button type="submit" className="contact-submit-button">
                <span>Send Message</span>
                <span aria-hidden="true">→</span>
              </button>

              <p className="contact-form-note">
                Your information will not be submitted to a server in this
                frontend-only version.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
