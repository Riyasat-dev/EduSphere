import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiCheck,
  FiCreditCard,
  FiLock,
  FiShield,
  FiUser,
  FiMail,
  FiPhone,
  FiStar,
  FiClock,
} from "react-icons/fi";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./Checkout.css";

const coursesData = {
  1: {
    title: "Modern React Development",
    instructor: "Alex Morgan",
    duration: "12 Weeks",
    students: "2.4K",
    rating: "4.9",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
  },

  2: {
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Williams",
    duration: "8 Weeks",
    students: "1.8K",
    rating: "4.8",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },

  3: {
    title: "JavaScript From Zero to Advanced",
    instructor: "Daniel Carter",
    duration: "14 Weeks",
    students: "3.1K",
    rating: "4.9",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80",
  },

  4: {
    title: "Python Programming Bootcamp",
    instructor: "Michael Scott",
    duration: "10 Weeks",
    students: "2.7K",
    rating: "4.8",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
  },

  5: {
    title: "Digital Marketing Strategy",
    instructor: "Emma Davis",
    duration: "6 Weeks",
    students: "1.5K",
    rating: "4.7",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },

  6: {
    title: "Data Science & Machine Learning",
    instructor: "James Anderson",
    duration: "16 Weeks",
    students: "2.2K",
    rating: "4.9",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
};

const Checkout = () => {
  const { id } = useParams();

  const course = coursesData[id] || coursesData[1];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("card");

  const [orderComplete, setOrderComplete] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setOrderComplete(true);
  };

  if (orderComplete) {
    return (
      <>
        <Navbar />

        <main className="checkout-page">
          <section className="checkout-success">
            <div className="success-icon">
              <FiCheck />
            </div>

            <span className="checkout-eyebrow">ENROLLMENT SUCCESSFUL</span>

            <h1>
              Welcome to <span>EduSphere.</span>
            </h1>

            <p>
              You have successfully enrolled in <strong>{course.title}</strong>.
              Your learning journey starts now.
            </p>

            <div className="success-course">
              <img src={course.image} alt={course.title} />

              <div>
                <h3>{course.title}</h3>
                <span>Instructor: {course.instructor}</span>
              </div>
            </div>

            <Link to="/courses" className="success-btn">
              Explore More Courses
            </Link>
          </section>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="checkout-page">
        {/* ==========================================
            CHECKOUT HERO
        ========================================== */}

        <section className="checkout-hero">
          <div className="checkout-hero-content">
            <Link to={`/courses/${id}`} className="back-link">
              <FiArrowLeft />
              Back to Course
            </Link>

            <span className="checkout-eyebrow">SECURE ENROLLMENT</span>

            <h1>
              Complete Your <span>Enrollment</span>
            </h1>

            <p>You're one step away from starting your learning journey.</p>
          </div>
        </section>

        {/* ==========================================
            CHECKOUT CONTENT
        ========================================== */}

        <section className="checkout-section">
          <div className="checkout-container">
            <form className="checkout-form" onSubmit={handleSubmit}>
              {/* STUDENT INFORMATION */}

              <div className="checkout-card">
                <div className="card-heading">
                  <div className="heading-icon">
                    <FiUser />
                  </div>

                  <div>
                    <span>STEP 01</span>
                    <h2>Your Information</h2>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>

                    <div className="input-wrapper">
                      <FiUser />

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>

                    <div className="input-wrapper">
                      <FiMail />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="phone">Phone Number</label>

                    <div className="input-wrapper">
                      <FiPhone />

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* PAYMENT METHOD */}

              <div className="checkout-card">
                <div className="card-heading">
                  <div className="heading-icon">
                    <FiCreditCard />
                  </div>

                  <div>
                    <span>STEP 02</span>
                    <h2>Payment Method</h2>
                  </div>
                </div>

                <div className="payment-options">
                  <button
                    type="button"
                    className={`payment-option ${
                      paymentMethod === "card" ? "active" : ""
                    }`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <FiCreditCard />

                    <div>
                      <strong>Credit / Debit Card</strong>
                      <span>Visa, Mastercard & more</span>
                    </div>

                    <div className="payment-radio">
                      {paymentMethod === "card" && <FiCheck />}
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`payment-option ${
                      paymentMethod === "bank" ? "active" : ""
                    }`}
                    onClick={() => setPaymentMethod("bank")}
                  >
                    <FiShield />

                    <div>
                      <strong>Bank Transfer</strong>
                      <span>Secure direct payment</span>
                    </div>

                    <div className="payment-radio">
                      {paymentMethod === "bank" && <FiCheck />}
                    </div>
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="card-payment-fields">
                    <div className="form-group full-width">
                      <label>Card Number</label>

                      <div className="input-wrapper">
                        <FiCreditCard />

                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Expiry Date</label>

                        <input
                          className="simple-input"
                          type="text"
                          placeholder="MM / YY"
                        />
                      </div>

                      <div className="form-group">
                        <label>CVV</label>

                        <input
                          className="simple-input"
                          type="password"
                          placeholder="•••"
                          maxLength="3"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "bank" && (
                  <div className="bank-message">
                    <FiShield />

                    <p>
                      Bank transfer instructions will be provided after you
                      confirm your enrollment.
                    </p>
                  </div>
                )}
              </div>

              {/* SUBMIT */}

              <button type="submit" className="complete-enrollment-btn">
                <FiLock />
                Complete Enrollment
              </button>

              <div className="secure-note">
                <FiShield />

                <span>
                  Your information is protected with secure encryption.
                </span>
              </div>
            </form>

            {/* ==========================================
                ORDER SUMMARY
            ========================================== */}

            <aside className="order-summary">
              <div className="summary-card">
                <span className="summary-eyebrow">YOUR COURSE</span>

                <div className="summary-image">
                  <img src={course.image} alt={course.title} />
                </div>

                <h2>{course.title}</h2>

                <p className="summary-instructor">By {course.instructor}</p>

                <div className="summary-meta">
                  <span>
                    <FiClock />
                    {course.duration}
                  </span>

                  <span>
                    <FiStar />
                    {course.rating}
                  </span>
                </div>

                <div className="summary-divider"></div>

                <div className="price-row">
                  <span>Course Price</span>
                  <strong>${course.price}</strong>
                </div>

                <div className="price-row">
                  <span>Enrollment Fee</span>
                  <strong>Free</strong>
                </div>

                <div className="summary-divider"></div>

                <div className="total-row">
                  <span>Total</span>
                  <strong>${course.price}</strong>
                </div>

                <div className="guarantee">
                  <FiShield />

                  <div>
                    <strong>Secure Enrollment</strong>

                    <span>Your purchase is protected.</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Checkout;
