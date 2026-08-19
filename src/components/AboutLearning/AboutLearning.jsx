import "./AboutLearning.css";
import { motion } from "framer-motion";
import { FaPlayCircle, FaCheckCircle } from "react-icons/fa";

const AboutLearning = () => {
  return (
    <section className="about-learning" id="about">
      <div className="about-learning-container">
        {/* Left Content */}
        <motion.div
          className="about-learning-content"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-tag">LEARN WITHOUT LIMITS</span>

          <h2>
            Build Skills That
            <span> Shape Your Future</span>
          </h2>

          <p>
            Learn from industry experts through practical courses, interactive
            lessons, and real-world projects designed to help you grow with
            confidence.
          </p>

          <div className="learning-features">
            <div>
              <FaCheckCircle />
              <span>Expert-led courses</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Learn at your own pace</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Practical real-world projects</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Certificates after completion</span>
            </div>
          </div>

          <button className="learning-btn">
            <FaPlayCircle />
            Explore Learning
          </button>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          className="learning-visual"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="visual-glow"></div>

          <div className="learning-card main-card">
            <div className="card-icon">🎓</div>

            <div>
              <h3>Learn. Practice. Grow.</h3>
              <p>Everything you need to level up your skills.</p>
            </div>
          </div>

          <div className="learning-card floating-card card-one">
            <strong>10K+</strong>
            <span>Active Learners</span>
          </div>

          <div className="learning-card floating-card card-two">
            <strong>500+</strong>
            <span>Premium Courses</span>
          </div>

          <div className="learning-card floating-card card-three">
            <strong>98%</strong>
            <span>Student Satisfaction</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutLearning;
