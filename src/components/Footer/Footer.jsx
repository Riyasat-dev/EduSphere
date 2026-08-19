import "./Footer.css";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
  FaArrowRight,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow footer-glow-1"></div>
      <div className="footer-glow footer-glow-2"></div>

      <div className="container">
        {/* ==========================================
            FOOTER MAIN
        ========================================== */}

        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <span className="logo-icon">
                <FaGraduationCap />
              </span>

              <span>
                Edu<span>Sphere</span>
              </span>
            </a>

            <p>
              Empowering learners with practical skills, expert-led courses, and
              opportunities to build a brighter future.
            </p>

            <div className="footer-contact">
              <div>
                <FaLocationDot />
                <span>Hyderabad, Pakistan</span>
              </div>

              <div>
                <FaEnvelope />
                <span>hello@edusphere.com</span>
              </div>

              <div>
                <FaPhone />
                <span>+92 300 1234567</span>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="footer-column">
            <h3>Platform</h3>

            <a href="#courses">Explore Courses</a>
            <a href="#categories">Categories</a>
            <a href="#instructors">Instructors</a>
            <a href="#testimonials">Reviews</a>
            <a href="#learning-journey">How It Works</a>
          </div>

          {/* Resources */}
          <div className="footer-column">
            <h3>Resources</h3>

            <a href="#about">About Us</a>
            <a href="#courses">Popular Courses</a>
            <a href="#learning-journey">Learning Guide</a>
            <a href="#final-cta">Get Started</a>
            <a href="#contact">Contact Us</a>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3>Stay Updated</h3>

            <p>
              Get the latest courses, learning resources, and exclusive offers
              directly in your inbox.
            </p>

            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" required />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaArrowRight />
              </motion.button>
            </form>

            <div className="footer-socials">
              <motion.a href="#" aria-label="Instagram" whileHover={{ y: -5 }}>
                <FaInstagram />
              </motion.a>

              <motion.a href="#" aria-label="Facebook" whileHover={{ y: -5 }}>
                <FaFacebookF />
              </motion.a>

              <motion.a href="#" aria-label="LinkedIn" whileHover={{ y: -5 }}>
                <FaLinkedinIn />
              </motion.a>

              <motion.a href="#" aria-label="X" whileHover={{ y: -5 }}>
                <FaXTwitter />
              </motion.a>
            </div>
          </div>
        </div>

        {/* ==========================================
            FOOTER BOTTOM
        ========================================== */}

        <div className="footer-bottom">
          <p>© 2026 EduSphere. All rights reserved.</p>

          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
