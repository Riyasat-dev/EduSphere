import { useState } from "react";
import {
  FiSearch,
  FiClock,
  FiUsers,
  FiStar,
  FiArrowRight,
  FiBookOpen,
  FiX,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";

import "./Courses.css";

const coursesData = [
  {
    id: 1,
    title: "Modern React Development",
    category: "Web Development",
    instructor: "Alex Morgan",
    level: "Intermediate",
    duration: "12 Weeks",
    students: "2.4K",
    rating: "4.9",
    price: "$89",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Sarah Williams",
    level: "Beginner",
    duration: "8 Weeks",
    students: "1.8K",
    rating: "4.8",
    price: "$69",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    instructor: "Daniel Carter",
    level: "Advanced",
    duration: "14 Weeks",
    students: "3.1K",
    rating: "4.9",
    price: "$99",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Python Programming Bootcamp",
    category: "Programming",
    instructor: "Michael Scott",
    level: "Beginner",
    duration: "10 Weeks",
    students: "2.7K",
    rating: "4.8",
    price: "$79",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Digital Marketing Strategy",
    category: "Marketing",
    instructor: "Emma Davis",
    level: "Intermediate",
    duration: "6 Weeks",
    students: "1.5K",
    rating: "4.7",
    price: "$59",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Data Science & Machine Learning",
    category: "Data Science",
    instructor: "James Anderson",
    level: "Advanced",
    duration: "16 Weeks",
    students: "2.2K",
    rating: "4.9",
    price: "$119",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = [
  "All Courses",
  "Web Development",
  "Design",
  "Programming",
  "Marketing",
  "Data Science",
];

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");

  const filteredCourses = coursesData.filter((course) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      course.title.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query);

    const matchesCategory =
      activeCategory === "All Courses" || course.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <main className="courses-page">
      <Navbar />

      {/* ==========================================
          COURSES HERO
      ========================================== */}

      <section className="courses-hero">
        <div className="courses-hero-bg"></div>

        <div className="courses-hero-content">
          <span className="courses-eyebrow">EXPLORE EDUSPHERE</span>

          <h1>
            Learn Skills.
            <span> Build Your Future.</span>
          </h1>

          <p>
            Discover expert-led courses designed to help you master in-demand
            skills, grow your career, and achieve your goals.
          </p>
        </div>
      </section>

      {/* ==========================================
          COURSES SECTION
      ========================================== */}

      <section className="courses-section">
        <div className="courses-container">
          {/* HEADER */}

          <div className="courses-header">
            <div className="courses-heading">
              <span className="section-eyebrow">OUR LEARNING LIBRARY</span>

              <h2>Find Your Perfect Course</h2>

              <p>
                Learn from industry experts and build skills that make a real
                difference.
              </p>
            </div>

            <div className="course-count">
              <FiBookOpen />
              <span>{filteredCourses.length} Courses Available</span>
            </div>
          </div>

          {/* SEARCH */}

          <div className="courses-toolbar">
            <div className="courses-search">
              <FiSearch className="search-icon" />

              <input
                type="text"
                placeholder="Search courses, categories or instructors..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />

              {searchQuery && (
                <button
                  className="clear-search"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY FILTERS */}

          <div className="category-wrapper">
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* COURSE GRID */}

          {filteredCourses.length > 0 ? (
            <div className="courses-grid">
              {filteredCourses.map((course) => (
                <article className="course-card" key={course.id}>
                  {/* IMAGE */}

                  <div className="course-image">
                    <img src={course.image} alt={course.title} />

                    <div className="image-overlay"></div>

                    <span className="course-category">{course.category}</span>

                    <span className="course-level">{course.level}</span>
                  </div>

                  {/* CONTENT */}

                  <div className="course-content">
                    {/* RATING */}

                    <div className="course-rating">
                      <FiStar />

                      <span>{course.rating}</span>

                      <span className="rating-divider">•</span>

                      <span>{course.students} students</span>
                    </div>

                    {/* TITLE */}

                    <h3>{course.title}</h3>

                    {/* INSTRUCTOR */}

                    <p className="course-instructor">
                      By <strong>{course.instructor}</strong>
                    </p>

                    {/* META */}

                    <div className="course-meta">
                      <span>
                        <FiClock />
                        {course.duration}
                      </span>

                      <span>
                        <FiUsers />
                        {course.students}
                      </span>
                    </div>

                    {/* FOOTER */}

                    <div className="course-footer">
                      <div className="course-price">
                        <span>Starting at</span>
                        <strong>{course.price}</strong>
                      </div>
                      <Link
                        to={`/courses/${course.id}`}
                        className="view-course"
                      >
                        <span>View Course</span>
                        <FiArrowRight />
                      </Link>{" "}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* NO RESULTS */

            <div className="no-courses">
              <div className="no-courses-icon">
                <FiSearch />
              </div>

              <h3>No Courses Found</h3>

              <p>We couldn't find any courses matching your search.</p>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Courses");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};
import Footer from "../../components/Footer/Footer";

export default Courses;
