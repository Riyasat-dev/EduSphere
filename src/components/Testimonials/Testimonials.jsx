import "./Testimonials.css";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Ayesha Khan",
    role: "Frontend Developer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    review:
      "EduSphere completely changed the way I learn. The courses are practical, well-structured, and helped me build real-world skills.",
  },
  {
    id: 2,
    name: "Hamza Ahmed",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    review:
      "The instructors explain complex concepts in a very simple way. I was able to improve my design skills and build a strong portfolio.",
  },
  {
    id: 3,
    name: "Sarah Williams",
    role: "Data Analyst",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    review:
      "I loved the flexibility of learning at my own pace. The hands-on projects gave me the confidence to apply my knowledge professionally.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        {/* Heading */}

        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-subtitle">STUDENT STORIES</span>

          <h2 className="section-title">
            What Our <span>Students Say</span>
          </h2>

          <p className="section-text">
            Thousands of learners are building new skills and achieving their
            goals with EduSphere.
          </p>
        </motion.div>

        {/* Testimonials */}

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              className="testimonial-card"
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -10 }}
            >
              {/* Quote */}

              <div className="quote-icon">
                <FaQuoteLeft />
              </div>

              {/* Stars */}

              <div className="testimonial-stars">
                {[...Array(5)].map((_, starIndex) => (
                  <FaStar key={starIndex} />
                ))}
              </div>

              {/* Review */}

              <p className="testimonial-review">"{testimonial.review}"</p>

              {/* Student */}

              <div className="testimonial-user">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                />

                <div>
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
