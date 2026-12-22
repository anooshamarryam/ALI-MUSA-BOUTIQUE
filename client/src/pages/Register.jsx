import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      setMessage("Registration successful! Please login.");

      setName("");
      setEmail("");
      setPassword("");
      setShowPassword(false);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="auth-brand">
          <span className="auth-brand-initials">AM</span>
          <h1>ALI MUSA</h1>
          <span className="auth-brand-subtitle">B O U T I Q U E</span>
        </div>

        <p className="auth-hero-text">
          Every detail tells a story. Discover timeless fashion and elegance.
        </p>

        <span className="auth-hero-bottom">STYLE • QUALITY • ELEGANCE</span>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-card">
          <span className="auth-eyebrow">JOIN OUR COLLECTION</span>

          <h2>Create Account</h2>

          <p className="auth-description">
            Create your boutique account and explore our exclusive fashion
            collection.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="register-name">Full Name</label>

              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email Address</label>

              <input
                id="register-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {message && (
              <p
                className={
                  message.startsWith("Registration successful")
                    ? "auth-message auth-success"
                    : "auth-message auth-error"
                }
                role="status"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>

          <Link to="/" className="auth-back-home">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Register;
