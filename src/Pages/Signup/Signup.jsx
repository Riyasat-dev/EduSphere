import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";

import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log("Signup Data:", formData);

    // Temporary navigation
    // Real authentication backend baad mein connect karenge
    navigate("/login");
  };

  return (
    <main className="signup-page">
      {/* ==========================================
          LEFT BRANDING PANEL
      ========================================== */}

      <section className="signup-brand-panel">
        <div className="signup-brand-content">
          {/* LOGO */}

          <Link to="/" className="signup-logo">
            <span className="signup-logo-icon">E</span>

            <span className="signup-logo-text">
              Edu<span>Sphere</span>
            </span>
          </Link>

          {/* BRAND MESSAGE */}

          <div className="signup-brand-message">
            <span className="signup-brand-eyebrow">START LEARNING TODAY</span>

            <h1>
              Build Skills.
              <span> Shape Your Future.</span>
            </h1>

            <p>
              Join EduSphere and unlock a world of high-quality courses designed
              to help you learn, grow, and achieve your goals.
            </p>

            <div className="signup-benefits">
              <div className="benefit-item">
                <span className="benefit-number">01</span>

                <div>
                  <h3>Learn at Your Pace</h3>

                  <p>Study anytime, anywhere.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-number">02</span>

                <div>
                  <h3>Expert Instructors</h3>

                  <p>Learn from industry professionals.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-number">03</span>

                <div>
                  <h3>Grow Your Career</h3>

                  <p>Build skills that matter.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SIGNUP FORM PANEL
      ========================================== */}

      <section className="signup-form-panel">
        <div className="signup-container">
          {/* MOBILE LOGO */}

          <Link to="/" className="mobile-signup-logo">
            <span className="signup-logo-icon">E</span>

            <span className="signup-logo-text">
              Edu<span>Sphere</span>
            </span>
          </Link>

          {/* HEADER */}

          <div className="signup-header">
            <span className="signup-eyebrow">CREATE ACCOUNT</span>

            <h2>
              Join
              <span> EduSphere</span>
            </h2>

            <p>Create your account and start your learning journey today.</p>
          </div>

          {/* SIGNUP FORM */}

          <form className="signup-form" onSubmit={handleSubmit}>
            {/* FULL NAME */}

            <div className="signup-form-group">
              <label htmlFor="name">Full Name</label>

              <div className="signup-input-wrapper">
                <FiUser className="signup-input-icon" />

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}

            <div className="signup-form-group">
              <label htmlFor="email">Email Address</label>

              <div className="signup-input-wrapper">
                <FiMail className="signup-input-icon" />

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

            <div className="signup-form-group">
              <label htmlFor="password">Password</label>

              <div className="signup-input-wrapper">
                <FiLock className="signup-input-icon" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength="6"
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="signup-form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>

              <div className="signup-input-wrapper">
                <FiLock className="signup-input-icon" />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  minLength="6"
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* TERMS */}

            <label className="terms-checkbox">
              <input type="checkbox" required />

              <span className="custom-check"></span>

              <span>
                I agree to the{" "}
                <a href="#terms" onClick={(event) => event.stopPropagation()}>
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#privacy" onClick={(event) => event.stopPropagation()}>
                  Privacy Policy
                </a>
              </span>
            </label>

            {/* CREATE ACCOUNT BUTTON */}

            <button type="submit" className="signup-submit-btn">
              <span>Create Account</span>

              <FiArrowRight />
            </button>
          </form>

          {/* DIVIDER */}

          <div className="signup-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          {/* GOOGLE BUTTON */}

          <button
            type="button"
            className="signup-google-btn"
            onClick={() => console.log("Google Signup clicked")}
          >
            <span className="signup-google-icon">G</span>

            <span>Continue with Google</span>
          </button>

          {/* LOGIN */}

          <p className="login-prompt">
            Already have an account?
            <Link to="/login">Sign In</Link>
          </p>

          {/* BACK HOME */}

          <Link to="/" className="signup-back-home">
            <span>←</span>
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Signup;
