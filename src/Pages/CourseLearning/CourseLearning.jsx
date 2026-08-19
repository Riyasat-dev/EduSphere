import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  // FiChevronDown,
  FiChevronRight,
  FiClock,
  FiFileText,
  // FiLock,
  FiMenu,
  FiPlay,
  FiPlayCircle,
  FiX,
} from "react-icons/fi";

import "./CourseLearning.css";

const courseData = {
  1: {
    title: "Modern React Development",
    category: "Web Development",
    instructor: "Alex Morgan",
    totalLessons: 12,
    completedLessons: 4,
    duration: "12 Weeks",
    lessons: [
      {
        id: 1,
        title: "Introduction to React",
        duration: "12 min",
        completed: true,
      },
      {
        id: 2,
        title: "Setting Up Your React Environment",
        duration: "18 min",
        completed: true,
      },
      {
        id: 3,
        title: "Understanding Components",
        duration: "24 min",
        completed: true,
      },
      {
        id: 4,
        title: "Props and State",
        duration: "21 min",
        completed: true,
      },
      {
        id: 5,
        title: "React Hooks Fundamentals",
        duration: "28 min",
        completed: false,
      },
      {
        id: 6,
        title: "Working with useEffect",
        duration: "25 min",
        completed: false,
      },
      {
        id: 7,
        title: "React Router",
        duration: "31 min",
        completed: false,
      },
      {
        id: 8,
        title: "Building Reusable Components",
        duration: "27 min",
        completed: false,
      },
      {
        id: 9,
        title: "Managing Forms",
        duration: "22 min",
        completed: false,
      },
      {
        id: 10,
        title: "API Integration",
        duration: "35 min",
        completed: false,
      },
      {
        id: 11,
        title: "Performance Optimization",
        duration: "29 min",
        completed: false,
      },
      {
        id: 12,
        title: "Final React Project",
        duration: "45 min",
        completed: false,
      },
    ],
  },

  2: {
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Sarah Williams",
    totalLessons: 8,
    completedLessons: 3,
    duration: "8 Weeks",
    lessons: [
      {
        id: 1,
        title: "Introduction to UI/UX",
        duration: "15 min",
        completed: true,
      },
      {
        id: 2,
        title: "Design Thinking",
        duration: "22 min",
        completed: true,
      },
      {
        id: 3,
        title: "User Research",
        duration: "26 min",
        completed: true,
      },
      {
        id: 4,
        title: "Wireframing",
        duration: "30 min",
        completed: false,
      },
      {
        id: 5,
        title: "Visual Design Principles",
        duration: "24 min",
        completed: false,
      },
      {
        id: 6,
        title: "Prototyping in Figma",
        duration: "35 min",
        completed: false,
      },
      {
        id: 7,
        title: "Usability Testing",
        duration: "20 min",
        completed: false,
      },
      {
        id: 8,
        title: "Final Design Project",
        duration: "40 min",
        completed: false,
      },
    ],
  },

  3: {
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    instructor: "Daniel Carter",
    totalLessons: 10,
    completedLessons: 2,
    duration: "14 Weeks",
    lessons: [
      {
        id: 1,
        title: "JavaScript Fundamentals",
        duration: "20 min",
        completed: true,
      },
      {
        id: 2,
        title: "Variables and Data Types",
        duration: "25 min",
        completed: true,
      },
      {
        id: 3,
        title: "Functions and Scope",
        duration: "28 min",
        completed: false,
      },
      {
        id: 4,
        title: "Arrays and Objects",
        duration: "32 min",
        completed: false,
      },
      {
        id: 5,
        title: "DOM Manipulation",
        duration: "35 min",
        completed: false,
      },
      {
        id: 6,
        title: "Events and Event Listeners",
        duration: "27 min",
        completed: false,
      },
      {
        id: 7,
        title: "Asynchronous JavaScript",
        duration: "40 min",
        completed: false,
      },
      {
        id: 8,
        title: "Promises and Async Await",
        duration: "38 min",
        completed: false,
      },
      {
        id: 9,
        title: "Modern JavaScript",
        duration: "35 min",
        completed: false,
      },
      {
        id: 10,
        title: "Final JavaScript Project",
        duration: "50 min",
        completed: false,
      },
    ],
  },

  4: {
    title: "Python Programming Bootcamp",
    category: "Programming",
    instructor: "Michael Scott",
    totalLessons: 8,
    completedLessons: 1,
    duration: "10 Weeks",
    lessons: [
      {
        id: 1,
        title: "Python Introduction",
        duration: "18 min",
        completed: true,
      },
      {
        id: 2,
        title: "Variables and Operators",
        duration: "22 min",
        completed: false,
      },
      {
        id: 3,
        title: "Conditions and Loops",
        duration: "30 min",
        completed: false,
      },
      {
        id: 4,
        title: "Functions",
        duration: "25 min",
        completed: false,
      },
      {
        id: 5,
        title: "Lists and Dictionaries",
        duration: "28 min",
        completed: false,
      },
      {
        id: 6,
        title: "Object Oriented Programming",
        duration: "35 min",
        completed: false,
      },
      {
        id: 7,
        title: "Working with APIs",
        duration: "30 min",
        completed: false,
      },
      {
        id: 8,
        title: "Final Python Project",
        duration: "45 min",
        completed: false,
      },
    ],
  },

  5: {
    title: "Digital Marketing Strategy",
    category: "Marketing",
    instructor: "Emma Davis",
    totalLessons: 6,
    completedLessons: 2,
    duration: "6 Weeks",
    lessons: [
      {
        id: 1,
        title: "Digital Marketing Fundamentals",
        duration: "18 min",
        completed: true,
      },
      {
        id: 2,
        title: "Understanding Your Audience",
        duration: "20 min",
        completed: true,
      },
      {
        id: 3,
        title: "Social Media Strategy",
        duration: "25 min",
        completed: false,
      },
      {
        id: 4,
        title: "Content Marketing",
        duration: "28 min",
        completed: false,
      },
      {
        id: 5,
        title: "SEO Fundamentals",
        duration: "30 min",
        completed: false,
      },
      {
        id: 6,
        title: "Marketing Campaign Project",
        duration: "40 min",
        completed: false,
      },
    ],
  },

  6: {
    title: "Data Science & Machine Learning",
    category: "Data Science",
    instructor: "James Anderson",
    totalLessons: 8,
    completedLessons: 1,
    duration: "16 Weeks",
    lessons: [
      {
        id: 1,
        title: "Introduction to Data Science",
        duration: "20 min",
        completed: true,
      },
      {
        id: 2,
        title: "Python for Data Science",
        duration: "35 min",
        completed: false,
      },
      {
        id: 3,
        title: "Data Cleaning",
        duration: "30 min",
        completed: false,
      },
      {
        id: 4,
        title: "Data Visualization",
        duration: "32 min",
        completed: false,
      },
      {
        id: 5,
        title: "Statistics Fundamentals",
        duration: "40 min",
        completed: false,
      },
      {
        id: 6,
        title: "Machine Learning Basics",
        duration: "45 min",
        completed: false,
      },
      {
        id: 7,
        title: "Model Training",
        duration: "42 min",
        completed: false,
      },
      {
        id: 8,
        title: "Final Machine Learning Project",
        duration: "60 min",
        completed: false,
      },
    ],
  },
};

const CourseLearning = () => {
  const { id } = useParams();

  const course = courseData[id] || courseData[1];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState(
    course.completedLessons + 1 <= course.totalLessons
      ? course.completedLessons + 1
      : 1,
  );

  const [completedLessons, setCompletedLessons] = useState(
    course.lessons
      .filter((lesson) => lesson.completed)
      .map((lesson) => lesson.id),
  );

  const activeLessonData =
    course.lessons.find((lesson) => lesson.id === activeLesson) ||
    course.lessons[0];

  const progress = Math.round(
    (completedLessons.length / course.totalLessons) * 100,
  );

  const selectLesson = (lessonId) => {
    setActiveLesson(lessonId);
    setSidebarOpen(false);
  };

  const toggleLessonComplete = () => {
    setCompletedLessons((previous) => {
      if (previous.includes(activeLesson)) {
        return previous.filter((lessonId) => lessonId !== activeLesson);
      }

      return [...previous, activeLesson];
    });
  };

  const goToNextLesson = () => {
    const currentIndex = course.lessons.findIndex(
      (lesson) => lesson.id === activeLesson,
    );

    if (currentIndex < course.lessons.length - 1) {
      setActiveLesson(course.lessons[currentIndex + 1].id);
    }
  };

  return (
    <main className="course-learning-page">
      {/* ==========================================
          TOP NAVBAR
      ========================================== */}

      <header className="learning-navbar">
        <div className="learning-navbar-left">
          <button
            className="learning-menu-btn"
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle lessons"
          >
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </button>

          <Link to="/courses" className="learning-back-btn">
            <FiArrowLeft />
            <span>Back to Courses</span>
          </Link>
        </div>

        <div className="learning-course-title">
          <span>{course.category}</span>
          <strong>{course.title}</strong>
        </div>

        <div className="learning-progress-mini">
          <span>{progress}% Complete</span>

          <div className="mini-progress">
            <div style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </header>

      {/* ==========================================
          MAIN LAYOUT
      ========================================== */}

      <div className="learning-layout">
        {/* ==========================================
            SIDEBAR OVERLAY
        ========================================== */}

        {sidebarOpen && (
          <div
            className="learning-sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* ==========================================
            LESSON SIDEBAR
        ========================================== */}

        <aside
          className={`learning-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
        >
          <div className="sidebar-header">
            <div>
              <span>COURSE CONTENT</span>
              <h2>Lessons</h2>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="sidebar-close"
            >
              <FiX />
            </button>
          </div>

          <div className="sidebar-progress">
            <div className="sidebar-progress-header">
              <span>Your Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="sidebar-progress-bar">
              <div style={{ width: `${progress}%` }}></div>
            </div>

            <p>
              {completedLessons.length} of {course.totalLessons} lessons
              completed
            </p>
          </div>

          <div className="lesson-list">
            {course.lessons.map((lesson) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isActive = activeLesson === lesson.id;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`lesson-item ${
                    isActive ? "active" : ""
                  } ${isCompleted ? "completed" : ""}`}
                  onClick={() => selectLesson(lesson.id)}
                >
                  <div className="lesson-status">
                    {isCompleted ? <FiCheck /> : <span>{lesson.id}</span>}
                  </div>

                  <div className="lesson-info">
                    <strong>{lesson.title}</strong>

                    <span>
                      <FiClock />
                      {lesson.duration}
                    </span>
                  </div>

                  {isCompleted && <FiCheck className="lesson-check" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* ==========================================
            LEARNING CONTENT
        ========================================== */}

        <section className="learning-content">
          {/* VIDEO AREA */}

          <div className="video-wrapper">
            <div className="video-placeholder">
              <div className="video-glow"></div>

              <button
                type="button"
                className="video-play-btn"
                aria-label="Play lesson"
              >
                <FiPlay />
              </button>

              <span className="video-label">
                Lesson {activeLesson} • {activeLessonData.duration}
              </span>
            </div>
          </div>

          {/* LESSON INFO */}

          <div className="lesson-main-info">
            <div className="lesson-heading">
              <div>
                <span className="lesson-eyebrow">
                  LESSON {activeLesson} OF {course.totalLessons}
                </span>

                <h1>{activeLessonData.title}</h1>

                <p>
                  Learn the essential concepts and practical techniques through
                  this expert-led lesson.
                </p>
              </div>

              <button
                type="button"
                className={`complete-lesson-btn ${
                  completedLessons.includes(activeLesson) ? "is-completed" : ""
                }`}
                onClick={toggleLessonComplete}
              >
                <FiCheck />

                {completedLessons.includes(activeLesson)
                  ? "Completed"
                  : "Mark as Complete"}
              </button>
            </div>

            {/* TABS */}

            <div className="lesson-tabs">
              <button className="active" type="button">
                Overview
              </button>

              <button type="button">
                <FiFileText />
                Resources
              </button>
            </div>

            {/* OVERVIEW */}

            <div className="lesson-overview">
              <h2>About This Lesson</h2>

              <p>
                In this lesson, you will build a strong understanding of the
                core concepts covered in this section. Follow along with the
                video, practice the examples, and apply what you learn to your
                own projects.
              </p>

              <div className="lesson-learning-box">
                <div className="learning-box-icon">
                  <FiPlayCircle />
                </div>

                <div>
                  <h3>What you'll learn</h3>

                  <ul>
                    <li>Understand the key concepts covered in this lesson.</li>
                    <li>Apply the techniques in practical projects.</li>
                    <li>Build confidence through hands-on practice.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* NAVIGATION */}

            <div className="lesson-navigation">
              <button
                type="button"
                className="previous-lesson-btn"
                disabled={activeLesson === 1}
                onClick={() => {
                  const currentIndex = course.lessons.findIndex(
                    (lesson) => lesson.id === activeLesson,
                  );

                  if (currentIndex > 0) {
                    setActiveLesson(course.lessons[currentIndex - 1].id);
                  }
                }}
              >
                <FiArrowLeft />
                Previous Lesson
              </button>

              <button
                type="button"
                className="next-lesson-btn"
                disabled={activeLesson === course.totalLessons}
                onClick={goToNextLesson}
              >
                Next Lesson
                <FiChevronRight />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default CourseLearning;
