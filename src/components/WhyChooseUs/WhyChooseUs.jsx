import "./WhyChooseUs.css";
import { motion } from "framer-motion";
import {
  FaChalkboardTeacher,
  FaLaptopCode,
  FaCertificate,
  FaClock,
  FaUsers,
  FaBookOpen,
} from "react-icons/fa";

const benefits = [
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Instructors",
    text: "Learn directly from experienced professionals and industry experts.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Practical Learning",
    text: "Build real-world projects and develop skills you can use immediately.",
  },
  {
    icon: <FaCertificate />,
    title: "Earn Certificates",
    text: "Get recognized certificates that showcase your achievements.",
  },
  {
    icon: <FaClock />,
    title: "Learn At Your Pace",
    text: "Study whenever you want with flexible learning designed around you.",
  },
  {
    icon: <FaUsers />,
    title: "Learning Community",
    text: "Connect with learners and grow together through a supportive community.",
  },
  {
    icon: <FaBookOpen />,
    title: "Updated Content",
    text: "Access fresh and relevant lessons aligned with modern industry trends.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose" id="why-us">
      <div className="why-container">
        {/* Heading */}
        <motion.div
          className="why-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">WHY CHOOSE US</span>

          <h2>
            Everything You Need
            <span> To Succeed</span>
          </h2>

          <p>
            We combine expert knowledge, practical projects, and flexible
            learning to create an experience that helps you turn your ambitions
            into real skills.
          </p>
        </motion.div>

        {/* Benefits */}
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div
              className="benefit-card"
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{ y: -8 }}
            >
              <div className="benefit-icon">{benefit.icon}</div>

              <div>
                <h3>{benefit.title}</h3>

                <p>{benefit.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="learning-stats"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="stat-item">
            <strong>50K+</strong>
            <span>Active Students</span>
          </div>

          <div className="stat-item">
            <strong>500+</strong>
            <span>Online Courses</span>
          </div>

          <div className="stat-item">
            <strong>120+</strong>
            <span>Expert Instructors</span>
          </div>

          <div className="stat-item">
            <strong>98%</strong>
            <span>Student Satisfaction</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
