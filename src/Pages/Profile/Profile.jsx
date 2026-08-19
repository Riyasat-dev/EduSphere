import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiAward,
  FiBookOpen,
  FiCalendar,
  FiCheck,
  FiClock,
  FiEdit3,
  FiLogOut,
  FiMail,
  FiMapPin,
  FiSave,
  FiSettings,
  FiUser,
  FiX,
} from "react-icons/fi";

import "./Profile.css";

const enrolledCourses = [
  {
    id: 1,
    title: "Modern React Development",
    category: "Web Development",
    instructor: "Alex Morgan",
    progress: 65,
    completedLessons: 8,
    totalLessons: 12,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Sarah Williams",
    progress: 42,
    completedLessons: 4,
    totalLessons: 8,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "JavaScript From Zero to Advanced",
    category: "Programming",
    instructor: "Daniel Carter",
    progress: 20,
    completedLessons: 2,
    totalLessons: 10,
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80",
  },
];

const achievements = [
  {
    id: 1,
    icon: <FiAward />,
    title: "Fast Learner",
    description: "Completed 5 lessons in one week.",
  },
  {
    id: 2,
    icon: <FiBookOpen />,
    title: "Course Explorer",
    description: "Enrolled in 3 different courses.",
  },
  {
    id: 3,
    icon: <FiCheck />,
    title: "First Milestone",
    description: "Completed your first learning milestone.",
  },
];

const Profile = () => {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "Riyasat",
    lastName: "Ali",
    email: "riyasatali2025.pk@gmail.com",
    location: "Hyderabad, Pakistan",
    bio: "Frontend developer and UI/UX enthusiast passionate about building modern digital experiences and learning new technologies.",
  });

  const [editProfile, setEditProfile] = useState(profile);

  const handleEdit = () => {
    setEditProfile(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditProfile(profile);
    setIsEditing(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEditProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    setProfile(editProfile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (!confirmLogout) {
      return;
    }

    // Remove saved authentication data
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect to login page
    navigate("/login", {
      replace: true,
    });
  };

  const [showSettings, setShowSettings] = useState(false);

  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: true,
    darkMode: true,
    privateProfile: false,
  });

  return (
    <main className="profile-page">
      {/* ==========================================
          PROFILE HEADER
      ========================================== */}

      <header className="profile-topbar">
        <Link to="/dashboard" className="profile-back-btn">
          <FiArrowLeft />
          <span>Back to Dashboard</span>
        </Link>

        <div className="profile-page-title">
          <FiUser />
          <span>My Profile</span>
        </div>
        <button
          type="button"
          className="profile-settings-btn"
          aria-label="Profile settings"
          onClick={() => setShowSettings(true)}
        >
          <FiSettings />
        </button>
      </header>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <div className="profile-container">
        {/* ==========================================
            PROFILE HERO
        ========================================== */}

        <section className="profile-hero-card">
          <div className="profile-hero-bg"></div>

          <div className="profile-hero-content">
            <div className="profile-avatar">
              <span>
                {profile.firstName.charAt(0)}
                {profile.lastName.charAt(0)}
              </span>

              <div className="avatar-status"></div>
            </div>

            <div className="profile-hero-info">
              <span className="profile-eyebrow">EDUSPHERE LEARNER</span>

              <h1>
                {profile.firstName} {profile.lastName}
              </h1>

              <p>{profile.bio}</p>

              <div className="profile-meta">
                <span>
                  <FiMail />
                  {profile.email}
                </span>

                <span>
                  <FiMapPin />
                  {profile.location}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="edit-profile-btn"
              onClick={handleEdit}
            >
              <FiEdit3 />
              Edit Profile
            </button>
          </div>
        </section>

        {/* ==========================================
            PROFILE STATS
        ========================================== */}

        <section className="profile-stats">
          <div className="profile-stat-card">
            <div className="stat-icon">
              <FiBookOpen />
            </div>

            <div>
              <strong>3</strong>
              <span>Enrolled Courses</span>
            </div>
          </div>

          <div className="profile-stat-card">
            <div className="stat-icon">
              <FiCheck />
            </div>

            <div>
              <strong>14</strong>
              <span>Lessons Completed</span>
            </div>
          </div>

          <div className="profile-stat-card">
            <div className="stat-icon">
              <FiClock />
            </div>

            <div>
              <strong>24h</strong>
              <span>Learning Time</span>
            </div>
          </div>

          <div className="profile-stat-card">
            <div className="stat-icon">
              <FiAward />
            </div>

            <div>
              <strong>3</strong>
              <span>Achievements</span>
            </div>
          </div>
        </section>

        {/* ==========================================
            PROFILE GRID
        ========================================== */}

        <div className="profile-grid">
          {/* ==========================================
              ENROLLED COURSES
          ========================================== */}

          <section className="profile-section courses-profile-section">
            <div className="profile-section-header">
              <div>
                <span className="section-eyebrow">YOUR LEARNING</span>

                <h2>Enrolled Courses</h2>

                <p>Continue learning and make progress toward your goals.</p>
              </div>

              <Link to="/courses" className="view-all-btn">
                Explore Courses
              </Link>
            </div>

            <div className="enrolled-courses-list">
              {enrolledCourses.map((course) => (
                <article className="enrolled-course-card" key={course.id}>
                  <div className="enrolled-course-image">
                    <img src={course.image} alt={course.title} />

                    <span>{course.category}</span>
                  </div>

                  <div className="enrolled-course-content">
                    <div className="enrolled-course-info">
                      <span className="course-instructor">
                        By {course.instructor}
                      </span>

                      <h3>{course.title}</h3>

                      <div className="course-progress-info">
                        <span>
                          {course.completedLessons} of {course.totalLessons}{" "}
                          lessons
                        </span>

                        <strong>{course.progress}%</strong>
                      </div>

                      <div className="course-progress-bar">
                        <div
                          style={{
                            width: `${course.progress}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    <Link
                      to={`/courses/${course.id}/learn`}
                      className="continue-course-btn"
                    >
                      Continue
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ==========================================
              ACHIEVEMENTS
          ========================================== */}

          <section className="profile-section achievements-section">
            <div className="profile-section-header">
              <div>
                <span className="section-eyebrow">YOUR MILESTONES</span>

                <h2>Achievements</h2>

                <p>Celebrate your learning progress and milestones.</p>
              </div>
            </div>

            <div className="achievements-list">
              {achievements.map((achievement) => (
                <div className="achievement-card" key={achievement.id}>
                  <div className="achievement-icon">{achievement.icon}</div>

                  <div className="achievement-info">
                    <h3>{achievement.title}</h3>

                    <p>{achievement.description}</p>
                  </div>

                  <FiCheck className="achievement-check" />
                </div>
              ))}
            </div>
          </section>

          {/* ==========================================
              ACCOUNT INFORMATION
          ========================================== */}

          <section className="profile-section account-section">
            <div className="profile-section-header">
              <div>
                <span className="section-eyebrow">ACCOUNT DETAILS</span>

                <h2>Profile Information</h2>
              </div>
            </div>

            <div className="account-details">
              <div className="account-detail">
                <span>Full Name</span>

                <strong>
                  {profile.firstName} {profile.lastName}
                </strong>
              </div>

              <div className="account-detail">
                <span>Email Address</span>

                <strong>{profile.email}</strong>
              </div>

              <div className="account-detail">
                <span>Location</span>

                <strong>{profile.location}</strong>
              </div>

              <div className="account-detail">
                <span>Member Since</span>

                <strong>
                  <FiCalendar />
                  July 2026
                </strong>
              </div>
            </div>
          </section>

          {/* ==========================================
              LOGOUT
          ========================================== */}

          <section className="logout-section">
            <div>
              <h3>Ready to leave?</h3>

              <p>You can safely logout from your EduSphere account.</p>
            </div>

            <button type="button" className="logout-btn" onClick={handleLogout}>
              <FiLogOut />
              Logout
            </button>
          </section>
        </div>
      </div>

      {/* ==========================================
          EDIT PROFILE MODAL
      ========================================== */}

      {isEditing && (
        <div className="edit-modal-overlay">
          <div className="edit-profile-modal">
            <div className="modal-header">
              <div>
                <span className="section-eyebrow">ACCOUNT SETTINGS</span>

                <h2>Edit Profile</h2>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={handleCancel}
                aria-label="Close edit profile"
              >
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={editProfile.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={editProfile.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={editProfile.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">Location</label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  value={editProfile.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="bio">About You</label>

                <textarea
                  id="bio"
                  name="bio"
                  rows="4"
                  value={editProfile.bio}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button type="submit" className="save-profile-btn">
                  <FiSave />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* ==========================================
    SETTINGS MODAL
========================================== */}

      {showSettings && (
        <div
          className="settings-modal-overlay"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="settings-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="settings-modal-header">
              <div>
                <span className="section-eyebrow">ACCOUNT PREFERENCES</span>

                <h2>Settings</h2>

                <p>Manage your EduSphere account preferences.</p>
              </div>

              <button
                type="button"
                className="settings-close-btn"
                onClick={() => setShowSettings(false)}
                aria-label="Close settings"
              >
                <FiX />
              </button>
            </div>

            <div className="settings-list">
              {/* Notifications */}

              <div className="setting-item">
                <div className="setting-item-info">
                  <div className="setting-icon">
                    <FiAward />
                  </div>

                  <div>
                    <h3>Notifications</h3>

                    <p>Receive notifications about your learning progress.</p>
                  </div>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={() =>
                      setSettings((previous) => ({
                        ...previous,
                        notifications: !previous.notifications,
                      }))
                    }
                  />

                  <span className="toggle-slider"></span>
                </label>
              </div>

              {/* Email Updates */}

              <div className="setting-item">
                <div className="setting-item-info">
                  <div className="setting-icon">
                    <FiMail />
                  </div>

                  <div>
                    <h3>Email Updates</h3>

                    <p>Get course updates and learning recommendations.</p>
                  </div>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.emailUpdates}
                    onChange={() =>
                      setSettings((previous) => ({
                        ...previous,
                        emailUpdates: !previous.emailUpdates,
                      }))
                    }
                  />

                  <span className="toggle-slider"></span>
                </label>
              </div>

              {/* Dark Mode */}

              <div className="setting-item">
                <div className="setting-item-info">
                  <div className="setting-icon">
                    <FiSettings />
                  </div>

                  <div>
                    <h3>Dark Mode</h3>

                    <p>Keep the premium dark appearance enabled.</p>
                  </div>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.darkMode}
                    onChange={() =>
                      setSettings((previous) => ({
                        ...previous,
                        darkMode: !previous.darkMode,
                      }))
                    }
                  />

                  <span className="toggle-slider"></span>
                </label>
              </div>

              {/* Private Profile */}

              <div className="setting-item">
                <div className="setting-item-info">
                  <div className="setting-icon">
                    <FiUser />
                  </div>

                  <div>
                    <h3>Private Profile</h3>

                    <p>Control whether other learners can view your profile.</p>
                  </div>
                </div>

                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.privateProfile}
                    onChange={() =>
                      setSettings((previous) => ({
                        ...previous,
                        privateProfile: !previous.privateProfile,
                      }))
                    }
                  />

                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="settings-modal-footer">
              <button
                type="button"
                className="settings-done-btn"
                onClick={() => setShowSettings(false)}
              >
                <FiCheck />
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Profile;
