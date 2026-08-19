import { useEffect, useRef, useState } from "react";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiChevronDown,
  FiBookOpen,
  FiArrowRight,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

import "./Navbar.css";

const courses = [
  {
    id: 1,
    title: "Modern React Development",
    category: "Web Development",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
  },
  {
    id: 3,
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
  },
  {
    id: 4,
    title: "Python Programming Bootcamp",
    category: "Programming",
  },
  {
    id: 5,
    title: "Digital Marketing Strategy",
    category: "Marketing",
  },
  {
    id: 6,
    title: "Data Science & Machine Learning",
    category: "Data Science",
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchInputRef = useRef(null);

  const location = useLocation();
  /* ==========================================
     CLOSE MENU
  ========================================== */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  /* ==========================================
     TOGGLE MENU
  ========================================== */

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
  };

  /* ==========================================
     OPEN SEARCH
  ========================================== */

  const openSearch = () => {
    setSearchOpen(true);
    setMenuOpen(false);
  };

  /* ==========================================
     CLOSE SEARCH
  ========================================== */

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  /* ==========================================
     CLOSE MENU ON ROUTE CHANGE
  ========================================== */

  /* ==========================================
     BODY SCROLL LOCK
  ========================================== */

  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  /* ==========================================
     ESCAPE KEY
  ========================================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      setMenuOpen(false);
      closeSearch();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ==========================================
     SEARCH INPUT AUTO FOCUS
  ========================================== */

  useEffect(() => {
    if (!searchOpen) return;

    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 150);

    return () => clearTimeout(timer);
  }, [searchOpen]);

  /* ==========================================
     FILTER COURSES
  ========================================== */

  const filteredCourses = courses.filter((course) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      course.title.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query)
    );
  });

  return (
    <>
      {/* ==========================================
          NAVBAR
      ========================================== */}

      <header className="navbar">
        <div className="nav-container">
          {/* LOGO */}

          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <span className="logo-icon">E</span>

            <span className="logo-text">
              Edu<span>Sphere</span>
            </span>
          </Link>

          {/* DESKTOP / MOBILE NAV LINKS */}

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link
              to="/"
              className={location.pathname === "/" ? "active-link" : ""}
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="/courses"
              className={
                location.pathname.startsWith("/courses") ? "active-link" : ""
              }
              onClick={closeMenu}
            >
              Courses
            </Link>

            <a href="/#categories" onClick={closeMenu}>
              Categories
              <FiChevronDown />
            </a>

            <a href="/#instructors" onClick={closeMenu}>
              Instructors
            </a>

            <a href="/#about" onClick={closeMenu}>
              About
            </a>
          </nav>

          {/* MOBILE MENU OVERLAY */}

          {menuOpen && (
            <div className="mobile-menu-overlay" onClick={closeMenu}></div>
          )}

          {/* RIGHT ACTIONS */}

          <div className="nav-actions">
            {/* SEARCH */}

            <button
              className="search-btn"
              type="button"
              aria-label="Search courses"
              onClick={openSearch}
            >
              <FiSearch />
            </button>

            {/* LOGIN */}

            <Link to="/login" className="login-btn" onClick={closeMenu}>
              Log In
            </Link>

            {/* GET STARTED */}

            <Link to="/signup" className="signup-btn" onClick={closeMenu}>
              Get Started
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      {/* ==========================================
          SEARCH OVERLAY
      ========================================== */}

      <div
        className={`search-overlay ${searchOpen ? "active" : ""}`}
        onClick={closeSearch}
      >
        <div
          className="search-modal"
          onClick={(event) => event.stopPropagation()}
        >
          {/* SEARCH HEADER */}

          <div className="search-header">
            <div>
              <span className="search-eyebrow">EXPLORE EDUSPHERE</span>

              <h2>
                Find Your Next <span>Course</span>
              </h2>
            </div>

            <button
              className="search-close"
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
            >
              <FiX />
            </button>
          </div>

          {/* SEARCH INPUT */}

          <div className="search-input-wrapper">
            <FiSearch className="search-input-icon" />

            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search courses, categories..."
            />

            {searchQuery && (
              <button
                className="clear-search"
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <FiX />
              </button>
            )}
          </div>

          {/* SEARCH RESULTS */}

          <div className="search-results">
            {/* EMPTY */}

            {searchQuery.trim() === "" ? (
              <div className="search-empty">
                <FiBookOpen />

                <p>Start typing to discover courses</p>

                <span>Search by course name or category</span>
              </div>
            ) : filteredCourses.length > 0 ? (
              <>
                <div className="results-label">Available Courses</div>

                {filteredCourses.map((course) => (
                  <Link
                    to={`/courses/${course.id}`}
                    className="search-result"
                    key={course.id}
                    onClick={closeSearch}
                  >
                    <div className="result-icon">
                      <FiBookOpen />
                    </div>

                    <div className="result-info">
                      <h3>{course.title}</h3>

                      <p>{course.category}</p>
                    </div>

                    <FiArrowRight className="result-arrow" />
                  </Link>
                ))}
              </>
            ) : (
              <div className="search-empty no-results">
                <FiSearch />

                <h3>No courses found</h3>

                <p>Try searching with a different keyword.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
