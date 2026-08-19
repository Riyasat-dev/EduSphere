import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import AboutLearning from "../../components/AboutLearning/AboutLearning";
import PopularCourses from "../../components/PopularCourses/PopularCourses";
import FeaturedCourse from "../../components/FeaturedCourse/FeaturedCourse";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import CourseCategories from "../../components/CourseCategories/CourseCategories";
import PopularInstructors from "../../components/PopularInstructors/PopularInstructors";
import LearningJourney from "../../components/LearningJourney/LearningJourney";
import Testimonials from "../../components/Testimonials/Testimonials";
import FinalCTA from "../../components/FinalCTA/FinalCTA";
import Footer from "../../components/Footer/Footer";

import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">
      <Navbar />

      <Hero />

      <AboutLearning />

      <PopularCourses />

      <FeaturedCourse />

      <WhyChooseUs />

      <CourseCategories />

      <PopularInstructors />

      <LearningJourney />

      <Testimonials />

      <FinalCTA />

      <Footer />
    </main>
  );
};

export default Home;
