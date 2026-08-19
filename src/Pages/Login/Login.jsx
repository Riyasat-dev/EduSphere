import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Login Data:", formData);

    // Temporary navigation
    // Real authentication backend baad mein connect karenge
    navigate("/");
  };

  return (
    <main className="login-page">
      {/* ==========================================
          LEFT BRANDING PANEL
      ========================================== */}

      <section className="login-brand-panel">
        <div className="brand-content">
          <Link to="/" className="login-logo">
            <span className="login-logo-icon">E</span>

            <span className="login-logo-text">
              Edu<span>Sphere</span>
            </span>
          </Link>

          <div className="brand-message">
            <span className="brand-eyebrow">WELCOME BACK</span>

            <h1>
              Continue Your
              <span> Learning Journey.</span>
            </h1>

            <p>
              Sign in to access your courses, track your progress, and continue
              learning with EduSphere.
            </p>
          </div>

          <div className="brand-decoration">
            <div className="decoration-circle circle-one"></div>
            <div className="decoration-circle circle-two"></div>
            <div className="decoration-circle circle-three"></div>
          </div>
        </div>
      </section>

      {/* ==========================================
          LOGIN FORM PANEL
      ========================================== */}

      <section className="login-form-panel">
        <div className="login-container">
          {/* MOBILE LOGO */}

          <Link to="/" className="mobile-login-logo">
            <span className="login-logo-icon">E</span>

            <span className="login-logo-text">
              Edu<span>Sphere</span>
            </span>
          </Link>

          {/* HEADER */}

          <div className="login-header">
            <span className="login-eyebrow">ACCOUNT LOGIN</span>

            <h2>
              Welcome
              <span> Back</span>
            </h2>

            <p>Enter your details to access your EduSphere account.</p>
          </div>

          {/* LOGIN FORM */}

          <form className="login-form" onSubmit={handleSubmit}>
            {/* EMAIL */}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <div className="input-wrapper">
                <FiMail className="input-icon" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div className="form-group">
              <div className="password-label-row">
                <label htmlFor="password">Password</label>

                <Link to="/forgot-password" className="forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <div className="input-wrapper">
                <FiLock className="input-icon" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}

            <div className="form-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />

                <span className="custom-checkbox"></span>

                <span>Remember me</span>
              </label>
            </div>

            {/* LOGIN BUTTON */}

            <button type="submit" className="login-submit-btn">
              <span>Sign In</span>

              <FiArrowRight />
            </button>
          </form>

          {/* DIVIDER */}

          <div className="login-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          {/* GOOGLE LOGIN */}

          <button
            type="button"
            className="google-login-btn"
            onClick={() => console.log("Google Login clicked")}
          >
            <span className="google-icon">G</span>

            <span>Continue with Google</span>
          </button>

          {/* SIGNUP */}

          <p className="signup-prompt">
            Don't have an account?
            <Link to="/signup">Create Account</Link>
          </p>

          {/* BACK HOME */}

          <Link to="/" className="back-home-link">
            <span>←</span>
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Login;
