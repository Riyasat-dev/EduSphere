import "./PopularInstructors.css";
import { motion } from "framer-motion";
import { FaStar, FaUsers, FaArrowRight, FaLinkedinIn } from "react-icons/fa";

const instructors = [
  {
    name: "Alex Morgan",
    role: "Senior React Developer",
    students: "12.5K",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sophia Williams",
    role: "UI/UX Design Expert",
    students: "9.8K",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Daniel Carter",
    role: "Data Science Specialist",
    students: "15.2K",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Emma Wilson",
    role: "Digital Marketing Expert",
    students: "8.4K",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

const PopularInstructors = () => {
  return (
    <section className="popular-instructors" id="instructors">
      <div className="container">
        {/* Heading */}

        <motion.div
          className="instructors-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-subtitle">MEET OUR EXPERTS</span>

          <h2 className="section-title">
            Learn From <span>Top Instructors</span>
          </h2>

          <p className="section-text">
            Learn directly from experienced professionals who bring real-world
            knowledge and practical skills into every lesson.
          </p>
        </motion.div>

        {/* Instructors */}

        <div className="instructors-grid">
          {instructors.map((instructor, index) => (
            <motion.div
              className="instructor-card"
              key={instructor.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -10 }}
            >
              {/* Image */}

              <div className="instructor-image">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  loading="lazy"
                />

                <div className="instructor-social">
                  <a href="#" aria-label={`${instructor.name} LinkedIn`}>
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>

              {/* Content */}

              <div className="instructor-content">
                <h3>{instructor.name}</h3>

                <p className="instructor-role">{instructor.role}</p>

                <div className="instructor-stats">
                  <span>
                    <FaStar />
                    {instructor.rating}
                  </span>

                  <span>
                    <FaUsers />
                    {instructor.students}
                  </span>
                </div>

                <button className="instructor-btn">
                  View Profile
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularInstructors;
