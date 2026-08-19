import "./LearningJourney.css";
import { motion } from "framer-motion";
import { FaSearch, FaPlayCircle, FaRocket } from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaSearch />,
    title: "Choose Your Course",
    text: "Explore expert-led courses designed to help you build practical skills and reach your goals.",
  },
  {
    number: "02",
    icon: <FaPlayCircle />,
    title: "Learn From Experts",
    text: "Watch engaging lessons, complete hands-on projects, and learn at your own pace.",
  },
  {
    number: "03",
    icon: <FaRocket />,
    title: "Build Your Future",
    text: "Apply your new skills, earn certificates, and take the next step toward your dream career.",
  },
];

const LearningJourney = () => {
  return (
    <section className="learning-journey" id="learning-journey">
      <div className="journey-glow journey-glow-1"></div>
      <div className="journey-glow journey-glow-2"></div>

      <div className="container">
        {/* Heading */}
        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-subtitle">HOW IT WORKS</span>

          <h2>
            Your Learning Journey
            <br />
            Starts <span>Here</span>
          </h2>

          <p>
            Start learning with a simple and flexible process designed to help
            you gain real-world skills and achieve your goals.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="journey-grid">
          {steps.map((step, index) => (
            <motion.div
              className="journey-card"
              key={step.number}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -10 }}
            >
              <div className="journey-number">{step.number}</div>

              <div className="journey-icon">{step.icon}</div>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

              {index < steps.length - 1 && <div className="journey-line"></div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningJourney;
