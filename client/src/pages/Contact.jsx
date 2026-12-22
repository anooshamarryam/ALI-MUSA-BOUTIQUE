import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Contact() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setStatus("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Login required
    if (!user) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const response = await api.post("/inquiries", {
        subject: formData.subject,
        message: formData.message,
      });

      setIsSuccess(true);

      setStatus(
        response.data.message ||
          "Your inquiry has been submitted successfully!",
      );

      setFormData({
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log("Inquiry Error:", error);

      setIsSuccess(false);

      if (error.response?.status === 401) {
        setStatus("Please login again to submit your inquiry.");
        navigate("/login");
      } else {
        setStatus(
          error.response?.data?.message ||
            "Message submission failed. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="boutique-contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">WE ARE HERE FOR YOU</span>

        <h1>Get in Touch</h1>

        <p>
          Have a question or need assistance? We would love to hear from you.
        </p>

        <div className="contact-hero-decoration">
          ✦ &nbsp; ALI MUSA BOUTIQUE &nbsp; ✦
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-info-panel">
          <span className="contact-info-eyebrow">LET'S CONNECT</span>

          <h2>We Would Love to Hear From You</h2>

          <p className="contact-info-description">
            Whether you have a question about our collection, need assistance
            with an order, or simply want to share your thoughts, feel free to
            contact us.
          </p>

          <div className="contact-info-divider"></div>

          <div className="contact-info-item">
            <div className="contact-info-icon">✉</div>
            <div>
              <h3>Email</h3>
              <p>Send us your inquiry through our contact form.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">♡</div>
            <div>
              <h3>Customer Care</h3>
              <p>We are happy to help with your questions.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">✧</div>
            <div>
              <h3>Our Promise</h3>
              <p>Your satisfaction is always important to us.</p>
            </div>
          </div>

          <div className="contact-info-bottom">ALI MUSA BOUTIQUE</div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span>CONTACT FORM</span>
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and share your inquiry with us.</p>
          </div>

          {user ? (
            <form className="boutique-contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <label>Customer Name</label>
                <input type="text" value={user.name || ""} disabled />
              </div>

              <div className="contact-field">
                <label>Email Address</label>
                <input type="email" value={user.email || ""} disabled />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is your inquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={120}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  maxLength={2000}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={loading}
              >
                {loading ? "Sending Message..." : "Send Message"}
                {!loading && <span> →</span>}
              </button>

              {status && (
                <p
                  className={`contact-status ${
                    isSuccess
                      ? "contact-status-success"
                      : "contact-status-error"
                  }`}
                  role="status"
                >
                  {status}
                </p>
              )}
            </form>
          ) : (
            <div className="contact-login-message">
              <p>
                Please login to your customer account before submitting an
                inquiry.
              </p>

              <button
                type="button"
                className="contact-submit-button"
                onClick={() => navigate("/login")}
              >
                Login to Continue →
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Contact;
