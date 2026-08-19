import "./FinalCTA.css";
import { motion } from "framer-motion";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";

const FinalCTA = () => {
  return (
    <section className="final-cta" id="final-cta">
      <div className="cta-glow cta-glow-1"></div>
      <div className="cta-glow cta-glow-2"></div>

      <div className="container">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-icon">
            <FaGraduationCap />
          </div>

          <span className="section-subtitle">START YOUR JOURNEY</span>

          <h2>
            Ready to Build Your
            <br />
            <span>Future?</span>
          </h2>

          <p>
            Join thousands of learners building valuable skills, exploring new
            opportunities, and creating a better future through online learning.
          </p>

          <div className="cta-actions">
            <motion.a
              href="#courses"
              className="cta-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Explore Courses
              <FaArrowRight />
            </motion.a>

            <motion.a
              href="#about"
              className="cta-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Learn More
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
