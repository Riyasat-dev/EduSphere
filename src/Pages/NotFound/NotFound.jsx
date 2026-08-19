import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome, FiSearch } from "react-icons/fi";

import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="not-found-page">
      {/* Background Effects */}
      <div className="not-found-glow not-found-glow-one"></div>
      <div className="not-found-glow not-found-glow-two"></div>

      <div className="not-found-content">
        {/* 404 Number */}
        <div className="not-found-number">
          <span>4</span>
          <div className="not-found-zero">
            <FiSearch />
          </div>
          <span>4</span>
        </div>

        {/* Text */}
        <span className="not-found-eyebrow">PAGE NOT FOUND</span>

        <h1>
          Looks Like You Took
          <span> A Wrong Turn.</span>
        </h1>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to your learning journey.
        </p>

        {/* Actions */}
        <div className="not-found-actions">
          <Link to="/" className="not-found-home-btn">
            <FiHome />
            Back to Home
          </Link>

          <Link to="/courses" className="not-found-courses-btn">
            Explore Courses
          </Link>
        </div>

        {/* Back */}
        <button
          type="button"
          className="not-found-back-btn"
          onClick={() => window.history.back()}
        >
          <FiArrowLeft />
          Go Back
        </button>
      </div>
    </main>
  );
};

export default NotFound;
