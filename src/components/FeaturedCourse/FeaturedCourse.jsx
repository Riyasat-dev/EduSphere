import "./FeaturedCourse.css";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaStar,
  FaClock,
  FaBookOpen,
  FaUsers,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const FeaturedCourse = () => {
  return (
    <section className="featured-course" id="featured-course">
      <div className="featured-container">
        {/* Left Visual */}
        <motion.div
          className="featured-visual"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="featured-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
              alt="Featured Web Development Course"
              className="featured-image"
            />

            <div className="featured-overlay"></div>

            {/* Play Button */}
            <motion.button
              className="featured-play"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaPlay />
            </motion.button>

            <span className="featured-badge">FEATURED COURSE</span>
          </div>

          {/* Floating Rating Card */}
          <motion.div
            className="featured-rating-card"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="rating-icon">
              <FaStar />
            </div>

            <div>
              <strong>4.9 / 5</strong>
              <span>2,500+ Reviews</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="featured-content"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="featured-tag">COURSE OF THE MONTH</span>

          <h2>
            Become a<span> Modern Web Developer</span>
          </h2>

          <p className="featured-description">
            Master modern web development from the ground up. Learn HTML, CSS,
            JavaScript, React, and build professional real-world projects that
            prepare you for a successful career.
          </p>

          {/* Instructor */}
          <div className="featured-instructor">
            <div className="instructor-avatar">AM</div>

            <div>
              <span>Instructor</span>
              <strong>Alex Morgan</strong>
            </div>
          </div>

          {/* Course Meta */}
          <div className="featured-meta">
            <div>
              <FaClock />
              <span>18 Hours</span>
            </div>

            <div>
              <FaBookOpen />
              <span>24 Lessons</span>
            </div>

            <div>
              <FaUsers />
              <span>12.5K Students</span>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="featured-learn">
            <h3>What You'll Learn</h3>

            <div className="learn-list">
              <span>
                <FaCheckCircle />
                Build responsive modern websites
              </span>

              <span>
                <FaCheckCircle />
                Master JavaScript fundamentals
              </span>

              <span>
                <FaCheckCircle />
                Create interactive React applications
              </span>

              <span>
                <FaCheckCircle />
                Build real-world portfolio projects
              </span>
            </div>
          </div>

          {/* Bottom */}
          <div className="featured-bottom">
            <div className="featured-price">
              <span>Course Price</span>
              <strong>$49</strong>
            </div>

            <motion.button
              className="featured-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Start Learning
              <FaArrowRight />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCourse;
