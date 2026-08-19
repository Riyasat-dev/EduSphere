import {
  FiBookOpen,
  FiClock,
  FiPlayCircle,
  FiCheckCircle,
  FiArrowRight,
  FiBarChart2,
  FiAward,
  FiSearch,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./MyCourses.css";

const enrolledCourses = [
  {
    id: 1,
    title: "Modern React Development",
    category: "Web Development",
    instructor: "Alex Morgan",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    progress: 72,
    completedLessons: 18,
    totalLessons: 25,
    duration: "12 Weeks",
    lastLesson: "React Hooks & Custom Hooks",
    status: "In Progress",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Sarah Williams",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    duration: "8 Weeks",
    lastLesson: "Design Systems & Components",
    status: "In Progress",
  },
  {
    id: 3,
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    instructor: "Daniel Carter",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80",
    progress: 100,
    completedLessons: 30,
    totalLessons: 30,
    duration: "14 Weeks",
    lastLesson: "Final Project",
    status: "Completed",
  },
  {
    id: 4,
    title: "Python Programming Bootcamp",
    category: "Programming",
    instructor: "Michael Scott",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
    progress: 28,
    completedLessons: 6,
    totalLessons: 22,
    duration: "10 Weeks",
    lastLesson: "Python Functions",
    status: "In Progress",
  },
];

const MyCourses = () => {
  const completedCourses = enrolledCourses.filter(
    (course) => course.progress === 100,
  ).length;

  const inProgressCourses = enrolledCourses.filter(
    (course) => course.progress < 100,
  ).length;

  const averageProgress = Math.round(
    enrolledCourses.reduce((total, course) => total + course.progress, 0) /
      enrolledCourses.length,
  );

  return (
    <main className="my-courses-page">
      <Navbar />

      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <section className="my-courses-hero">
        <div className="my-courses-hero-glow"></div>

        <div className="my-courses-container">
          <div className="my-courses-hero-content">
            <span className="my-courses-eyebrow">
              <FiBookOpen />
              YOUR LEARNING SPACE
            </span>

            <h1>
              My <span>Courses</span>
            </h1>

            <p>
              Continue your learning journey, track your progress, and build
              valuable skills at your own pace.
            </p>
          </div>

          <Link to="/courses" className="browse-courses-btn">
            <FiSearch />
            <span>Browse Courses</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* ==========================================
          STATS
      ========================================== */}

      <section className="learning-stats-section">
        <div className="my-courses-container">
          <div className="learning-stats-grid">
            <div className="learning-stat-card">
              <div className="stat-icon">
                <FiBookOpen />
              </div>

              <div className="stat-info">
                <span>Total Courses</span>
                <strong>{enrolledCourses.length}</strong>
              </div>
            </div>

            <div className="learning-stat-card">
              <div className="stat-icon">
                <FiPlayCircle />
              </div>

              <div className="stat-info">
                <span>In Progress</span>
                <strong>{inProgressCourses}</strong>
              </div>
            </div>

            <div className="learning-stat-card">
              <div className="stat-icon">
                <FiCheckCircle />
              </div>

              <div className="stat-info">
                <span>Completed</span>
                <strong>{completedCourses}</strong>
              </div>
            </div>

            <div className="learning-stat-card">
              <div className="stat-icon">
                <FiBarChart2 />
              </div>

              <div className="stat-info">
                <span>Average Progress</span>
                <strong>{averageProgress}%</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          COURSES SECTION
      ========================================== */}

      <section className="my-courses-section">
        <div className="my-courses-container">
          <div className="my-courses-section-header">
            <div>
              <span className="section-eyebrow">YOUR LEARNING LIBRARY</span>

              <h2>Continue Learning</h2>

              <p>
                Pick up where you left off and keep moving toward your goals.
              </p>
            </div>

            <span className="course-total">
              {enrolledCourses.length} Enrolled Courses
            </span>
          </div>

          {/* ==========================================
              COURSE GRID
          ========================================== */}

          <div className="my-courses-grid">
            {enrolledCourses.map((course) => (
              <article className="my-course-card" key={course.id}>
                {/* IMAGE */}

                <div className="my-course-image">
                  <img src={course.image} alt={course.title} />

                  <div className="my-course-image-overlay"></div>

                  <span className="my-course-category">{course.category}</span>

                  <span
                    className={`course-status ${
                      course.progress === 100 ? "completed" : ""
                    }`}
                  >
                    {course.progress === 100 ? (
                      <>
                        <FiCheckCircle />
                        Completed
                      </>
                    ) : (
                      <>
                        <FiPlayCircle />
                        In Progress
                      </>
                    )}
                  </span>
                </div>

                {/* CONTENT */}

                <div className="my-course-content">
                  <div className="my-course-top">
                    <span className="course-duration">
                      <FiClock />
                      {course.duration}
                    </span>

                    <span className="course-lessons">
                      {course.completedLessons}/{course.totalLessons} Lessons
                    </span>
                  </div>

                  <h3>{course.title}</h3>

                  <p className="course-instructor">
                    By <strong>{course.instructor}</strong>
                  </p>

                  {/* PROGRESS */}

                  <div className="course-progress-section">
                    <div className="progress-header">
                      <span>Your Progress</span>
                      <strong>{course.progress}%</strong>
                    </div>

                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* LAST LESSON */}

                  <div className="last-lesson">
                    <div className="last-lesson-icon">
                      <FiPlayCircle />
                    </div>

                    <div>
                      <span>Continue from</span>
                      <strong>{course.lastLesson}</strong>
                    </div>
                  </div>

                  {/* ACTION */}

                  <div className="my-course-footer">
                    {course.progress === 100 ? (
                      <Link
                        to={`/courses/${course.id}`}
                        className="continue-btn completed-btn"
                      >
                        <FiAward />
                        <span>View Certificate</span>
                      </Link>
                    ) : (
                      <Link
                        to={`/courses/${course.id}`}
                        className="continue-btn"
                      >
                        <FiPlayCircle />
                        <span>Continue Learning</span>
                        <FiArrowRight />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ==========================================
              EMPTY / BROWSE CTA
          ========================================== */}

          <div className="explore-more">
            <div className="explore-more-icon">
              <FiBookOpen />
            </div>

            <div className="explore-more-content">
              <h3>Want to learn something new?</h3>

              <p>
                Explore our growing library of expert-led courses and discover
                your next skill.
              </p>
            </div>

            <Link to="/courses" className="explore-more-btn">
              Explore Courses
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default MyCourses;
