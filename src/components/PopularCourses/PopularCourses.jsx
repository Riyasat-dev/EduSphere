import "./PopularCourses.css";
import { motion } from "framer-motion";
import { FaStar, FaUsers, FaClock, FaArrowRight } from "react-icons/fa";

const courses = [
  {
    category: "Development",
    title: "Modern Web Development",
    instructor: "Alex Morgan",
    rating: "4.9",
    students: "12.5K",
    duration: "18 Hours",
    price: "$49",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "UI/UX Design",
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Williams",
    rating: "4.8",
    students: "8.2K",
    duration: "14 Hours",
    price: "$39",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Business",
    title: "Digital Marketing Strategy",
    instructor: "David Carter",
    rating: "4.9",
    students: "10.8K",
    duration: "12 Hours",
    price: "$45",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Data Science",
    title: "Data Science & AI",
    instructor: "Emma Wilson",
    rating: "5.0",
    students: "15.4K",
    duration: "22 Hours",
    price: "$59",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

const PopularCourses = () => {
  return (
    <section className="popular-courses" id="courses">
      <div className="courses-container">
        {/* Heading */}
        <motion.div
          className="courses-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-tag">EXPLORE COURSES</span>

            <h2>
              Learn From The
              <span> Best Courses</span>
            </h2>
          </div>

          <p>
            Discover practical courses designed by industry experts to help you
            build real-world skills and achieve your goals.
          </p>
        </motion.div>

        {/* Course Grid */}
        <div className="courses-grid">
          {courses.map((course, index) => (
            <motion.div
              className="course-card"
              key={course.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -10 }}
            >
              {/* Image */}
              <div className="course-image">
                <img src={course.image} alt={course.title} loading="lazy" />

                <span className="course-category">{course.category}</span>

                <div className="course-price">{course.price}</div>
              </div>

              {/* Content */}
              <div className="course-content">
                <div className="course-rating">
                  <FaStar />
                  <strong>{course.rating}</strong>
                  <span>({course.students})</span>
                </div>

                <h3>{course.title}</h3>

                <p className="course-instructor">By {course.instructor}</p>

                <div className="course-meta">
                  <span>
                    <FaUsers />
                    {course.students}
                  </span>

                  <span>
                    <FaClock />
                    {course.duration}
                  </span>
                </div>

                <button className="course-btn">
                  View Course
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Button */}
        <motion.div
          className="courses-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <button className="view-all-btn">
            View All Courses
            <FaArrowRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularCourses;
