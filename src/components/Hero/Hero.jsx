import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiPlay,
  FiStar,
  FiBookOpen,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Background Glow */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-container">
        {/* ==========================================
            LEFT CONTENT
        ========================================== */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge-dot"></span>
            Learn from anywhere, anytime
          </motion.div>

          <h1 className="hero-title">
            Unlock Your
            <span className="gradient-text"> Potential </span>
            Through Learning.
          </h1>

          <p className="hero-description">
            Learn in-demand skills from expert instructors and build the
            knowledge you need to achieve your goals and shape your future.
          </p>

          {/* CTA Buttons */}

          <div className="hero-actions">
            <motion.a
              href="#courses"
              className="primary-btn"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Courses
              <FiArrowRight />
            </motion.a>

            <motion.a
              href="#about"
              className="hero-play-btn"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="play-icon">
                <FiPlay />
              </span>

              <span>How it works</span>
            </motion.a>
          </div>

          {/* Trust Stats */}

          <div className="hero-trust">
            <div className="trust-item">
              <strong>50K+</strong>
              <span>Active Learners</span>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <strong>1,200+</strong>
              <span>Expert Courses</span>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <div className="rating">
                <FiStar />
                <strong>4.9</strong>
              </div>

              <span>Student Rating</span>
            </div>
          </div>
        </motion.div>

        {/* ==========================================
            RIGHT VISUAL
        ========================================== */}

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          {/* Main Visual */}

          <div className="hero-main-card">
            <div className="card-top">
              <div>
                <span className="mini-label">POPULAR COURSE</span>

                <h3>UI/UX Design Masterclass</h3>
              </div>

              <div className="course-rating">
                <FiStar />
                <span>4.9</span>
              </div>
            </div>

            {/* Course Visual */}

            <div className="course-preview">
              <div className="preview-shape shape-1"></div>
              <div className="preview-shape shape-2"></div>

              <div className="preview-content">
                <FiBookOpen />

                <span>Learn Creative Design</span>
              </div>
            </div>

            {/* Course Footer */}

            <div className="course-footer">
              <div className="instructor">
                <div className="instructor-avatar">A</div>

                <div>
                  <strong>Alex Morgan</strong>
                  <span>Design Instructor</span>
                </div>
              </div>

              <div className="course-price">
                <span>From</span>
                <strong>$49</strong>
              </div>
            </div>
          </div>

          {/* Floating Students Card */}

          <motion.div
            className="floating-card students-card"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-icon">
              <FiUsers />
            </div>

            <div>
              <strong>50K+</strong>
              <span>Happy Students</span>
            </div>
          </motion.div>

          {/* Floating Progress Card */}

          <motion.div
            className="floating-card progress-card"
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="progress-top">
              <span>Your Progress</span>

              <FiCheckCircle />
            </div>

            <div className="progress-bar">
              <span></span>
            </div>

            <div className="progress-bottom">
              <strong>78%</strong>
              <span>Keep learning!</span>
            </div>
          </motion.div>

          {/* Floating Badge */}

          <div className="floating-badge">
            <FiCheckCircle />

            <span>Learn at your own pace</span>
          </div>

          {/* Decorative Dots */}

          <div className="hero-dots dots-1"></div>
          <div className="hero-dots dots-2"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;