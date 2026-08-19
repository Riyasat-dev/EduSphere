import "./CourseCategories.css";
import { motion } from "framer-motion";
import {
  FaCode,
  FaPalette,
  FaBriefcase,
  FaBullhorn,
  FaDatabase,
  FaRobot,
  FaArrowRight,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    icon: <FaCode />,
    title: "Development",
    courses: "120+ Courses",
    description: "Master modern programming and build powerful applications.",
  },
  {
    id: 2,
    icon: <FaPalette />,
    title: "UI/UX Design",
    courses: "85+ Courses",
    description: "Create beautiful and user-friendly digital experiences.",
  },
  {
    id: 3,
    icon: <FaBriefcase />,
    title: "Business",
    courses: "70+ Courses",
    description: "Develop business skills and grow your professional career.",
  },
  {
    id: 4,
    icon: <FaBullhorn />,
    title: "Marketing",
    courses: "60+ Courses",
    description: "Learn digital marketing strategies that drive real results.",
  },
  {
    id: 5,
    icon: <FaDatabase />,
    title: "Data Science",
    courses: "90+ Courses",
    description: "Turn data into insights with analytics and machine learning.",
  },
  {
    id: 6,
    icon: <FaRobot />,
    title: "AI & Machine Learning",
    courses: "75+ Courses",
    description:
      "Explore artificial intelligence and build intelligent systems.",
  },
];

const CourseCategories = () => {
  return (
    <section className="course-categories" id="categories">
      <div className="container">
        {/* Heading */}

        <motion.div
          className="categories-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-subtitle">EXPLORE CATEGORIES</span>

          <h2 className="section-title">
            Learn Something <span>New</span>
          </h2>

          <p className="section-text">
            Explore our wide range of learning categories and discover the
            perfect skills to take your career to the next level.
          </p>
        </motion.div>

        {/* Categories Grid */}

        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.div
              className="category-card"
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -10 }}
            >
              {/* Glow */}

              <div className="category-glow"></div>

              {/* Icon */}

              <div className="category-icon">{category.icon}</div>

              {/* Content */}

              <div className="category-content">
                <h3>{category.title}</h3>

                <span className="category-count">{category.courses}</span>

                <p>{category.description}</p>

                <button className="category-link">
                  Explore Category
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

export default CourseCategories;
