import { Link } from "react-router-dom";
import { useState } from "react";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Demo login only
    // Replace this with your backend API authentication.

    setError(
      "Login authentication is not connected yet. Please connect your backend API."
    );
  };

  return (
    <main className="tms-login-page">
      <div className="container">
        <div className="login-wrapper">
          {/* Left Information Section */}
          <div className="login-info">
            <div className="login-brand">
              <div className="login-brand-icon">
                <i className="bi bi-bus-front-fill"></i>
              </div>

              <div>
                <h3>NIYD TMS</h3>
                <span>Transport Management System</span>
              </div>
            </div>

            <div className="login-info-content">
              <span className="login-info-label">
                WELCOME BACK
              </span>

              <h1>
                Manage your
                <br />
                journey with us.
              </h1>

              <p>
                Access your transportation services, manage
                your routes and stay updated with the latest
                announcements.
              </p>

              <div className="login-features">
                <div>
                  <i className="bi bi-check-circle-fill"></i>
                  Easy transportation management
                </div>

                <div>
                  <i className="bi bi-check-circle-fill"></i>
                  Real-time route information
                </div>

                <div>
                  <i className="bi bi-check-circle-fill"></i>
                  Secure account access
                </div>
              </div>
            </div>

            <div className="login-info-footer">
              <i className="bi bi-shield-check"></i>
              Your journey, managed with care.
            </div>
          </div>

          {/* Right Login Form */}
          <div className="login-form-section">
            <div className="login-mobile-brand">
              <div className="login-brand-icon">
                <i className="bi bi-bus-front-fill"></i>
              </div>

              <h3>NIYD TMS</h3>
            </div>

            <div className="login-form-header">
              <span className="login-form-label">
                ACCOUNT ACCESS
              </span>

              <h2>Welcome Back!</h2>

              <p>
                Please enter your credentials to sign in.
              </p>
            </div>

            {error && (
              <div className="alert alert-danger" role="alert">
                <i className="bi bi-exclamation-circle-fill me-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="form-label">
                  Email Address / Trainee ID
                </label>

                <div className="login-input-group">
                  <i className="bi bi-person"></i>

                  <input
                    type="text"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email or trainee ID"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="login-password-label">
                  <label
                    htmlFor="password"
                    className="form-label"
                  >
                    Password
                  </label>
                </div>

                <div className="login-input-group">
                  <i className="bi bi-lock"></i>

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <i
                      className={`bi ${
                        showPassword ? "bi-eye-slash" : "bi-eye"
                      }`}
                    ></i>
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="login-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />

                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="login-submit-btn"
              >
                Sign In
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>

            <div className="login-divider">
              <span>SECURE ACCESS</span>
            </div>

            <div className="login-security">
              <i className="bi bi-shield-lock-fill"></i>

              <p>
                Your account information is protected.
                Please do not share your password with anyone.
              </p>
            </div>

            <div className="login-back-home">
              <Link to="/">
                <i className="bi bi-arrow-left"></i>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
