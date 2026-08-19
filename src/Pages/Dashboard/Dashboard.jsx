import {
  FiBookOpen,
  FiClock,
  FiAward,
  FiTrendingUp,
  FiPlay,
  FiArrowRight,
  FiCheckCircle,
  FiBarChart2,
  // FiCalendar,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiHome,
  // FiBook,
  FiHeart,
  // FiDownload,
} from "react-icons/fi";

import { Link } from "react-router-dom";
// import { FiUser } from "react-icons/fi";
import { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./Dashboard.css";

const enrolledCourses = [
  {
    id: 1,
    title: "Modern React Development",
    category: "Web Development",
    instructor: "Alex Morgan",
    progress: 72,
    lessonsCompleted: 18,
    totalLessons: 25,
    duration: "12 Weeks",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    lastLesson: "Building Reusable React Components",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Sarah Williams",
    progress: 45,
    lessonsCompleted: 12,
    totalLessons: 28,
    duration: "8 Weeks",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
    lastLesson: "Creating User Personas",
  },
  {
    id: 3,
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    instructor: "Daniel Carter",
    progress: 28,
    lessonsCompleted: 9,
    totalLessons: 32,
    duration: "14 Weeks",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80",
    lastLesson: "Understanding JavaScript Functions",
  },
];

const recentActivity = [
  {
    icon: FiCheckCircle,
    title: "Completed a lesson",
    course: "Modern React Development",
    time: "2 hours ago",
  },
  {
    icon: FiAward,
    title: "Earned a new achievement",
    course: "Fast Learner",
    time: "Yesterday",
  },
  {
    icon: FiBookOpen,
    title: "Started a new course",
    course: "UI/UX Design Masterclass",
    time: "3 days ago",
  },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <main className="dashboard-page">
      <Navbar />

      {/* ==========================================
          MOBILE SIDEBAR OVERLAY
      ========================================== */}

      <div
        className={`dashboard-overlay ${sidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      {/* ==========================================
          DASHBOARD LAYOUT
      ========================================== */}

      <div className="dashboard-layout">
        {/* ==========================================
            SIDEBAR
        ========================================== */}

        <aside className={`dashboard-sidebar ${sidebarOpen ? "active" : ""}`}>
          <div className="dashboard-sidebar-header">
            <div className="dashboard-user">
              <div className="dashboard-avatar">RA</div>

              <div>
                <strong>Riyasat Ali</strong>
                <span>Student</span>
              </div>
            </div>

            <button
              className="sidebar-close"
              onClick={closeSidebar}
              aria-label="Close sidebar"
            >
              <FiX />
            </button>
          </div>

          {/* SIDEBAR NAVIGATION */}

          <nav className="dashboard-nav">
            <span className="dashboard-nav-label">MAIN MENU</span>

            <Link
              to="/dashboard"
              className="dashboard-nav-link active"
              onClick={closeSidebar}
            >
              <FiHome />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/courses"
              className="dashboard-nav-link"
              onClick={closeSidebar}
            >
              <FiBookOpen />
              <span>Browse Courses</span>
            </Link>

            <Link to="/my-courses" className="dashboard-action">
              My Courses
            </Link>

            <a
              href="#certificates"
              className="dashboard-nav-link"
              onClick={closeSidebar}
            >
              <FiAward />
              <span>Certificates</span>
            </a>

            <span className="dashboard-nav-label">ACCOUNT</span>

            <Link to="/profile" className="profile-btn">
              <FiUser />
              <span>Profile</span>
            </Link>

            <a
              href="#settings"
              className="dashboard-nav-link"
              onClick={closeSidebar}
            >
              <FiSettings />
              <span>Settings</span>
            </a>
          </nav>

          {/* SIDEBAR BOTTOM */}

          <div className="dashboard-sidebar-bottom">
            <div className="sidebar-help-card">
              <FiHeart />

              <div>
                <strong>Keep Learning</strong>

                <span>
                  You're doing great. Keep your learning streak alive!
                </span>
              </div>
            </div>

            <button className="logout-btn">
              <FiLogOut />
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* ==========================================
            MAIN CONTENT
        ========================================== */}

        <section className="dashboard-main">
          {/* MOBILE HEADER */}

          <div className="dashboard-mobile-header">
            <button
              className="dashboard-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard menu"
            >
              <FiMenu />
            </button>

            <span>My Dashboard</span>

            <div className="mobile-avatar">RA</div>
          </div>

          {/* ==========================================
              WELCOME HEADER
          ========================================== */}

          <div className="dashboard-welcome">
            <div>
              <span className="dashboard-eyebrow">WELCOME BACK</span>

              <h1>
                Keep Learning,
                <span> Riyasat.</span>
              </h1>

              <p>
                Continue your learning journey and build skills that move your
                career forward.
              </p>
            </div>

            <Link to="/courses" className="browse-courses-btn">
              Browse Courses
              <FiArrowRight />
            </Link>
          </div>

          {/* ==========================================
              STATS
          ========================================== */}

          <div className="dashboard-stats">
            <div className="dashboard-stat-card">
              <div className="stat-icon purple">
                <FiBookOpen />
              </div>

              <div className="stat-info">
                <span>Enrolled Courses</span>
                <strong>06</strong>
              </div>

              <div className="stat-trend">+2 this month</div>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon blue">
                <FiClock />
              </div>

              <div className="stat-info">
                <span>Learning Hours</span>
                <strong>48.5</strong>
              </div>

              <div className="stat-trend">+12% this week</div>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon green">
                <FiAward />
              </div>

              <div className="stat-info">
                <span>Certificates</span>
                <strong>03</strong>
              </div>

              <div className="stat-trend">1 earned recently</div>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon orange">
                <FiTrendingUp />
              </div>

              <div className="stat-info">
                <span>Current Streak</span>
                <strong>12 Days</strong>
              </div>

              <div className="stat-trend">Keep it going!</div>
            </div>
          </div>

          {/* ==========================================
              CONTINUE LEARNING
          ========================================== */}

          <section className="dashboard-section" id="my-courses">
            <div className="section-header">
              <div>
                <span className="section-eyebrow">
                  PICK UP WHERE YOU LEFT OFF
                </span>

                <h2>Continue Learning</h2>
              </div>

              <Link to="/courses" className="view-all-link">
                View All
                <FiArrowRight />
              </Link>
            </div>

            <div className="continue-card">
              <div className="continue-image">
                <img
                  src={enrolledCourses[0].image}
                  alt={enrolledCourses[0].title}
                />

                <div className="continue-image-overlay"></div>

                <span className="continue-category">
                  {enrolledCourses[0].category}
                </span>
              </div>

              <div className="continue-content">
                <span className="continue-label">CONTINUE YOUR COURSE</span>

                <h3>{enrolledCourses[0].title}</h3>

                <p>
                  Last lesson: <strong>{enrolledCourses[0].lastLesson}</strong>
                </p>

                <div className="continue-progress">
                  <div className="progress-header">
                    <span>Your Progress</span>

                    <strong>{enrolledCourses[0].progress}%</strong>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${enrolledCourses[0].progress}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <Link
                  to={`/courses/${enrolledCourses[0].id}`}
                  className="continue-btn"
                >
                  <FiPlay />
                  Continue Learning
                </Link>
              </div>
            </div>
          </section>

          {/* ==========================================
              MY COURSES
          ========================================== */}

          <section className="dashboard-section">
            <div className="section-header">
              <div>
                <span className="section-eyebrow">YOUR LEARNING LIBRARY</span>

                <h2>My Courses</h2>
              </div>

              <Link to="/courses" className="view-all-link">
                Explore More
                <FiArrowRight />
              </Link>
            </div>

            <div className="my-courses-grid">
              {enrolledCourses.map((course) => (
                <article className="dashboard-course-card" key={course.id}>
                  <div className="dashboard-course-image">
                    <img src={course.image} alt={course.title} />

                    <span>{course.category}</span>
                  </div>

                  <div className="dashboard-course-content">
                    <h3>{course.title}</h3>

                    <p>By {course.instructor}</p>

                    <div className="course-progress-info">
                      <div>
                        <span>Progress</span>

                        <strong>{course.progress}%</strong>
                      </div>

                      <span>
                        {course.lessonsCompleted}/{course.totalLessons} lessons
                      </span>
                    </div>

                    <div className="progress-bar small">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${course.progress}%`,
                        }}
                      ></div>
                    </div>

                    <Link
                      to={`/courses/${course.id}`}
                      className="course-continue-link"
                    >
                      Continue
                      <FiArrowRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ==========================================
              BOTTOM GRID
          ========================================== */}

          <div className="dashboard-bottom-grid">
            {/* ==========================================
                RECENT ACTIVITY
            ========================================== */}

            <section className="dashboard-panel">
              <div className="section-header">
                <div>
                  <span className="section-eyebrow">YOUR ACTIVITY</span>

                  <h2>Recent Activity</h2>
                </div>

                <FiBarChart2 className="panel-header-icon" />
              </div>

              <div className="activity-list">
                {recentActivity.map((activity, index) => {
                  const ActivityIcon = activity.icon;

                  return (
                    <div className="activity-item" key={index}>
                      <div className="activity-icon">
                        <ActivityIcon />
                      </div>

                      <div className="activity-content">
                        <strong>{activity.title}</strong>

                        <span>{activity.course}</span>
                      </div>

                      <time>{activity.time}</time>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ==========================================
                WEEKLY PROGRESS
            ========================================== */}

            <section className="dashboard-panel weekly-progress">
              <div className="section-header">
                <div>
                  <span className="section-eyebrow">YOUR PERFORMANCE</span>

                  <h2>Weekly Progress</h2>
                </div>

                <FiTrendingUp className="panel-header-icon" />
              </div>

              <div className="weekly-score">
                <div className="score-circle">
                  <div>
                    <strong>78%</strong>
                    <span>Goal</span>
                  </div>
                </div>

                <div className="score-info">
                  <strong>Great progress!</strong>

                  <p>You've completed 6 hours of learning this week.</p>
                </div>
              </div>

              <div className="weekly-stats">
                <div>
                  <FiClock />
                  <span>6.2 Hours</span>
                  <small>Learning Time</small>
                </div>

                <div>
                  <FiCheckCircle />
                  <span>12 Lessons</span>
                  <small>Completed</small>
                </div>
              </div>
            </section>
          </div>

          {/* ==========================================
              CERTIFICATE CTA
          ========================================== */}

          <section className="certificate-banner" id="certificates">
            <div className="certificate-icon">
              <FiAward />
            </div>

            <div className="certificate-content">
              <span>KEEP GOING</span>

              <h2>Your next certificate is waiting.</h2>

              <p>
                Complete your courses and showcase your achievements with
                professional certificates.
              </p>
            </div>

            <Link to="/courses" className="certificate-btn">
              View My Progress
              <FiArrowRight />
            </Link>
          </section>
        </section>
      </div>

      <Footer />
    </main>
  );
};

export default Dashboard;
