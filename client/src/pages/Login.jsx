import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await login(email.trim(), password);

      setMessage("Login successful!");

      // Admin goes to dashboard
      if (response?.user?.role === "admin") {
        navigate("/admin", { replace: true });
        return;
      }

      // Customer returns to the page from which login was requested
      const requestedPage = location.state?.from;
      const restoreCartSelection = location.state?.restoreCartSelection;

      if (
        typeof requestedPage === "string" &&
        requestedPage.startsWith("/") &&
        !requestedPage.startsWith("//")
      ) {
        navigate(requestedPage, {
          replace: true,
          state: restoreCartSelection ? { restoreCartSelection } : null,
        });
      } else {
        navigate("/profile", { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <h1>ALI MUSA BOUTIQUE</h1>
        <p>Elegance in Every Detail</p>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-card">
          <h2>Welcome Back</h2>
          <p>Login to your account</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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

            {error && <p className="auth-message auth-error">{error}</p>}

            {message && <p className="auth-message auth-success">{message}</p>}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>

          <Link to="/" className="auth-back-home">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
