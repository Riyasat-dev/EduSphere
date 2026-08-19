import { useState } from "react";
import { Link, useParams } from "react-router-dom";
// import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiDownload,
  FiGlobe,
  FiHeart,
  FiLock,
  FiPlay,
  FiStar,
  FiUsers,
} from "react-icons/fi";

import "./CourseDetails.css";
const courses = {
  1: {
    title: "Modern React Development",
    category: "Web Development",
    level: "Intermediate",
    rating: "4.9",
    reviews: "2,480",
    students: "18,500",
    duration: "24 hours",
    lessons: "48 lessons",
    language: "English",
    price: "$49",
    oldPrice: "$99",
    instructor: "Alex Morgan",
    instructorRole: "Senior Frontend Developer",
    instructorInitials: "AM",
    description:
      "Master modern React development and build production-ready web applications using React, JavaScript, reusable components, and modern frontend best practices.",
    whatYouLearn: [
      "Build modern and responsive React applications",
      "Understand components, props, state, and hooks",
      "Work with React Router for multi-page experiences",
      "Create reusable and scalable UI components",
      "Manage application state effectively",
      "Connect React applications with APIs",
      "Optimize React applications for performance",
      "Deploy your projects to production",
    ],
    curriculum: [
      {
        title: "Getting Started with React",
        lessons: 6,
        duration: "2h 15m",
      },
      {
        title: "Components, Props & State",
        lessons: 8,
        duration: "3h 20m",
      },
      {
        title: "React Hooks & Modern Patterns",
        lessons: 9,
        duration: "4h 10m",
      },
      {
        title: "Routing & Application Architecture",
        lessons: 7,
        duration: "3h 25m",
      },
      {
        title: "Working with APIs",
        lessons: 6,
        duration: "3h 05m",
      },
      {
        title: "Building a Real-World Project",
        lessons: 8,
        duration: "5h 15m",
      },
      {
        title: "Optimization & Deployment",
        lessons: 4,
        duration: "2h 30m",
      },
    ],
  },
  2: {
    title: "UI/UX Design Masterclass",
    category: "Design",
    level: "Beginner",
    rating: "4.8",
    reviews: "1,920",
    students: "12,400",
    duration: "18 hours",
    lessons: "36 lessons",
    language: "English",
    price: "$39",
    oldPrice: "$79",
    instructor: "Sarah Williams",
    instructorRole: "Product Designer",
    instructorInitials: "SW",
    description:
      "Learn the complete UI/UX design process and create beautiful, user-centered digital experiences from research to final prototype.",
    whatYouLearn: [
      "Understand the complete UI/UX design process",
      "Conduct user research and define user needs",
      "Create wireframes and user flows",
      "Design modern and accessible interfaces",
      "Build professional design systems",
      "Create interactive prototypes",
      "Present your design decisions professionally",
      "Build a strong design portfolio",
    ],
    curriculum: [
      {
        title: "Introduction to UI/UX",
        lessons: 5,
        duration: "2h 10m",
      },
      {
        title: "User Research & Personas",
        lessons: 6,
        duration: "3h 00m",
      },
      {
        title: "Wireframing & User Flows",
        lessons: 5,
        duration: "2h 20m",
      },
      {
        title: "Visual Design Fundamentals",
        lessons: 7,
        duration: "3h 30m",
      },
      {
        title: "Design Systems",
        lessons: 5,
        duration: "2h 15m",
      },
      {
        title: "Prototyping & Case Study",
        lessons: 8,
        duration: "4h 45m",
      },
    ],
  },
  3: {
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    level: "Intermediate",
    rating: "4.9",
    reviews: "3,120",
    students: "24,800",
    duration: "32 hours",
    lessons: "64 lessons",
    language: "English",
    price: "$59",
    oldPrice: "$119",
    instructor: "Daniel Carter",
    instructorRole: "JavaScript Engineer",
    instructorInitials: "DC",
    description:
      "Go from JavaScript fundamentals to advanced concepts and build a strong foundation for modern frontend development.",
    whatYouLearn: [
      "Master JavaScript fundamentals",
      "Understand functions and modern ES6+ syntax",
      "Work with arrays, objects, and data structures",
      "Understand asynchronous JavaScript",
      "Work with APIs and JSON",
      "Master DOM manipulation",
      "Write clean and maintainable JavaScript",
      "Build practical JavaScript projects",
    ],
    curriculum: [
      {
        title: "JavaScript Fundamentals",
        lessons: 10,
        duration: "4h 20m",
      },
      {
        title: "Functions & Modern JavaScript",
        lessons: 9,
        duration: "4h 00m",
      },
      {
        title: "Objects, Arrays & Data",
        lessons: 8,
        duration: "3h 40m",
      },
      {
        title: "DOM & Browser APIs",
        lessons: 8,
        duration: "4h 15m",
      },
      {
        title: "Asynchronous JavaScript",
        lessons: 9,
        duration: "4h 30m",
      },
      {
        title: "Real-World Projects",
        lessons: 12,
        duration: "7h 15m",
      },
    ],
  },
  4: {
    title: "Python Programming Bootcamp",
    category: "Programming",
    level: "Beginner",
    rating: "4.8",
    reviews: "2,650",
    students: "19,200",
    duration: "28 hours",
    lessons: "56 lessons",
    language: "English",
    price: "$45",
    oldPrice: "$89",
    instructor: "Michael Brooks",
    instructorRole: "Python Developer",
    instructorInitials: "MB",
    description:
      "Learn Python from scratch and develop the programming skills needed to create real-world applications and automation projects.",
    whatYouLearn: [
      "Learn Python programming from scratch",
      "Understand variables and data types",
      "Work with functions and modules",
      "Use object-oriented programming",
      "Handle files and exceptions",
      "Work with external libraries",
      "Automate repetitive tasks",
      "Build practical Python projects",
    ],
    curriculum: [
      {
        title: "Python Fundamentals",
        lessons: 10,
        duration: "4h 30m",
      },
      {
        title: "Functions & Modules",
        lessons: 8,
        duration: "3h 40m",
      },
      {
        title: "Object-Oriented Programming",
        lessons: 10,
        duration: "5h 10m",
      },
      {
        title: "Files, Errors & Exceptions",
        lessons: 7,
        duration: "3h 20m",
      },
      {
        title: "Automation with Python",
        lessons: 9,
        duration: "4h 45m",
      },
      {
        title: "Final Projects",
        lessons: 12,
        duration: "6h 35m",
      },
    ],
  },
  5: {
    title: "Digital Marketing Strategy",
    category: "Marketing",
    level: "Beginner",
    rating: "4.7",
    reviews: "1,540",
    students: "9,800",
    duration: "15 hours",
    lessons: "30 lessons",
    language: "English",
    price: "$35",
    oldPrice: "$69",
    instructor: "Emma Wilson",
    instructorRole: "Digital Marketing Strategist",
    instructorInitials: "EW",
    description:
      "Learn how to create effective digital marketing strategies and grow brands through content, social media, SEO, and analytics.",
    whatYouLearn: [
      "Create a complete digital marketing strategy",
      "Understand modern content marketing",
      "Build effective social media campaigns",
      "Learn SEO fundamentals",
      "Understand paid advertising basics",
      "Track campaigns with analytics",
      "Create marketing funnels",
      "Measure marketing performance",
    ],
    curriculum: [
      {
        title: "Digital Marketing Fundamentals",
        lessons: 5,
        duration: "2h 10m",
      },
      {
        title: "Content Marketing",
        lessons: 5,
        duration: "2h 30m",
      },
      {
        title: "Social Media Strategy",
        lessons: 6,
        duration: "3h 00m",
      },
      {
        title: "SEO & Search Strategy",
        lessons: 5,
        duration: "2h 20m",
      },
      {
        title: "Analytics & Performance",
        lessons: 4,
        duration: "2h 00m",
      },
      {
        title: "Final Marketing Strategy",
        lessons: 5,
        duration: "3h 00m",
      },
    ],
  },
  6: {
    title: "Data Science & Machine Learning",
    category: "Data Science",
    level: "Advanced",
    rating: "4.9",
    reviews: "1,860",
    students: "11,700",
    duration: "35 hours",
    lessons: "70 lessons",
    language: "English",
    price: "$69",
    oldPrice: "$129",
    instructor: "Robert Adams",
    instructorRole: "Data Scientist",
    instructorInitials: "RA",
    description:
      "Explore data science and machine learning fundamentals while working on practical projects using real-world datasets.",
    whatYouLearn: [
      "Understand data science fundamentals",
      "Work with Python for data analysis",
      "Clean and prepare real-world datasets",
      "Create meaningful data visualizations",
      "Understand machine learning algorithms",
      "Train and evaluate predictive models",
      "Work with real-world datasets",
      "Build a portfolio-ready ML project",
    ],
    curriculum: [
      {
        title: "Data Science Fundamentals",
        lessons: 10,
        duration: "4h 45m",
      },
      {
        title: "Python for Data Science",
        lessons: 12,
        duration: "6h 00m",
      },
      {
        title: "Data Cleaning & Visualization",
        lessons: 10,
        duration: "5h 10m",
      },
      {
        title: "Machine Learning Fundamentals",
        lessons: 12,
        duration: "6h 20m",
      },
      {
        title: "Model Training & Evaluation",
        lessons: 10,
        duration: "5h 15m",
      },
      {
        title: "Real-World ML Project",
        lessons: 16,
        duration: "7h 30m",
      },
    ],
  },
};

const CourseDetails = () => {
  const { id } = useParams();

  const course = courses[id] || courses[1];

  const [openSection, setOpenSection] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <main className="course-details-page">
      {/* ==========================================
          COURSE HERO
      ========================================== */}

      <section className="course-details-hero">
        <div className="course-details-container">
          <Link to="/courses" className="back-courses-link">
            <FiArrowLeft />
            Back to Courses
          </Link>

          <div className="course-details-hero-grid">
            {/* HERO CONTENT */}

            <div className="course-details-hero-content">
              <div className="course-breadcrumb">
                <Link to="/">Home</Link>

                <span>/</span>

                <Link to="/courses">Courses</Link>

                <span>/</span>

                <span>{course.category}</span>
              </div>

              <span className="course-details-category">{course.category}</span>

              <h1>{course.title}</h1>

              <p className="course-details-description">{course.description}</p>

              <div className="course-rating-row">
                <div className="course-rating">
                  <strong>{course.rating}</strong>

                  <div className="stars">
                    {[...Array(5)].map((_, index) => (
                      <FiStar key={index} className="star-filled" />
                    ))}
                  </div>

                  <span>({course.reviews} reviews)</span>
                </div>

                <span className="rating-divider">•</span>

                <span>{course.students} students</span>
              </div>

              <div className="course-instructor-mini">
                <div className="instructor-avatar">
                  {course.instructorInitials}
                </div>

                <div>
                  <span>Created by</span>

                  <strong>{course.instructor}</strong>
                </div>
              </div>

              <div className="course-hero-meta">
                <span>
                  <FiClock />
                  {course.duration}
                </span>

                <span>
                  <FiBookOpen />
                  {course.lessons}
                </span>

                <span>
                  <FiGlobe />
                  {course.language}
                </span>

                <span>
                  <FiUsers />
                  {course.level}
                </span>
              </div>
            </div>

            {/* COURSE PREVIEW CARD */}

            <div className="course-preview-card">
              <div className="course-preview-image">
                <div className="preview-gradient"></div>

                <div className="preview-grid"></div>

                <div className="preview-code">
                  <span>&lt;</span>
                  <span>EduSphere</span>
                  <span>/&gt;</span>
                </div>

                <button
                  className="preview-play"
                  type="button"
                  aria-label="Preview course"
                >
                  <FiPlay />
                </button>

                <span className="preview-label">COURSE PREVIEW</span>
              </div>

              <div className="course-purchase">
                <div className="course-price-row">
                  <strong>{course.price}</strong>

                  <del>{course.oldPrice}</del>

                  <span>50% OFF</span>
                </div>

                <p className="purchase-note">
                  Lifetime access • One-time payment
                </p>

                <Link to={`/checkout/${course.id}`} className="enroll-btn">
                  Enroll Now
                </Link>
                <Link
                  to={`/courses/${id}/learn`}
                  className="continue-learning-btn"
                >
                  <FiPlay />
                  Continue Learning
                  <FiArrowRight />
                </Link>
                <button
                  className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                  type="button"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <FiHeart fill={isWishlisted ? "currentColor" : "none"} />

                  {isWishlisted ? "Added to Wishlist" : "Add to Wishlist"}
                </button>

                <div className="purchase-includes">
                  <h4>This course includes:</h4>

                  <span>
                    <FiPlay />
                    24 hours on-demand video
                  </span>

                  <span>
                    <FiDownload />
                    Downloadable resources
                  </span>

                  <span>
                    <FiLock />
                    Lifetime access
                  </span>

                  <span>
                    <FiBookOpen />
                    Certificate of completion
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          COURSE CONTENT
      ========================================== */}

      <section className="course-details-content">
        <div className="course-details-container">
          <div className="course-content-grid">
            {/* MAIN CONTENT */}

            <div className="course-main-content">
              {/* WHAT YOU LEARN */}

              <section className="learn-section">
                <div className="section-heading-small">
                  <span>WHAT YOU'LL LEARN</span>

                  <h2>
                    Build skills that
                    <span> move you forward.</span>
                  </h2>
                </div>

                <div className="learning-points">
                  {course.whatYouLearn.map((item, index) => (
                    <div className="learning-point" key={index}>
                      <span>
                        <FiCheck />
                      </span>

                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* CURRICULUM */}

              <section className="curriculum-section">
                <div className="section-heading-small">
                  <span>COURSE CONTENT</span>

                  <h2>
                    Explore the
                    <span> curriculum.</span>
                  </h2>

                  <p>
                    {course.curriculum.length} sections
                    {" • "}
                    {course.lessons}
                    {" • "}
                    {course.duration} total
                  </p>
                </div>

                <div className="curriculum-list">
                  {course.curriculum.map((section, index) => (
                    <div
                      className={`curriculum-item ${
                        openSection === index ? "open" : ""
                      }`}
                      key={index}
                    >
                      <button
                        className="curriculum-header"
                        type="button"
                        onClick={() => toggleSection(index)}
                      >
                        <span className="curriculum-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="curriculum-title">
                          {section.title}

                          <small>
                            {section.lessons} lessons
                            {" • "}
                            {section.duration}
                          </small>
                        </span>

                        <FiChevronDown />
                      </button>

                      <div className="curriculum-body">
                        <div>
                          <FiPlay />

                          <span>Introduction to this section</span>

                          <small>08:24</small>
                        </div>

                        <div>
                          <FiPlay />

                          <span>Core concepts and practical examples</span>

                          <small>18:42</small>
                        </div>

                        <div>
                          <FiLock />

                          <span>Hands-on project lesson</span>

                          <small>24:16</small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* REQUIREMENTS */}

              <section className="requirements-section">
                <div className="section-heading-small">
                  <span>REQUIREMENTS</span>

                  <h2>
                    What you need
                    <span> to get started.</span>
                  </h2>
                </div>

                <ul className="requirements-list">
                  <li>
                    <FiCheck />
                    Basic computer knowledge
                  </li>

                  <li>
                    <FiCheck />A willingness to learn and practice
                  </li>

                  <li>
                    <FiCheck />
                    No previous advanced experience required
                  </li>
                </ul>
              </section>
            </div>

            {/* SIDEBAR */}

            <aside className="course-details-sidebar">
              <div className="sidebar-card">
                <span className="sidebar-label">COURSE AT A GLANCE</span>

                <div className="sidebar-stat">
                  <FiClock />

                  <div>
                    <span>Duration</span>

                    <strong>{course.duration}</strong>
                  </div>
                </div>

                <div className="sidebar-stat">
                  <FiBookOpen />

                  <div>
                    <span>Lessons</span>

                    <strong>{course.lessons}</strong>
                  </div>
                </div>

                <div className="sidebar-stat">
                  <FiUsers />

                  <div>
                    <span>Students</span>

                    <strong>{course.students}</strong>
                  </div>
                </div>

                <div className="sidebar-stat">
                  <FiGlobe />

                  <div>
                    <span>Language</span>

                    <strong>{course.language}</strong>
                  </div>
                </div>
              </div>

              {/* INSTRUCTOR */}

              <div className="instructor-card">
                <span className="sidebar-label">YOUR INSTRUCTOR</span>

                <div className="instructor-profile">
                  <div className="instructor-large-avatar">
                    {course.instructorInitials}
                  </div>

                  <div>
                    <h3>{course.instructor}</h3>

                    <p>{course.instructorRole}</p>
                  </div>
                </div>

                <p className="instructor-description">
                  Learn from an experienced professional with practical industry
                  knowledge and a passion for helping students grow.
                </p>

                <button className="instructor-profile-btn" type="button">
                  View Instructor Profile
                  <FiArrowRight />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ==========================================
          FINAL CTA
      ========================================== */}

      <section className="course-details-cta">
        <div className="course-details-container">
          <div className="course-cta-content">
            <span>READY TO START?</span>

            <h2>
              Start learning
              <br />
              <strong>today.</strong>
            </h2>

            <p>
              Join thousands of students and start building skills that can
              transform your future.
            </p>

            <Link to="/courses" className="course-cta-btn">
              Explore More Courses
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CourseDetails;
