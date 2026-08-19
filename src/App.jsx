import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home/Home";
import Courses from "./Pages/Courses/Courses";
import CourseDetails from "./Pages/CourseDetails/CourseDetails";
import Checkout from "./Pages/Checkout/Checkout";
import Dashboard from "./Pages/Dashboard/Dashboard";
import MyCourses from "./Pages/MyCourses/MyCourses";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import CourseLearning from "./Pages/CourseLearning/CourseLearning";
import Profile from "./Pages/Profile/Profile";
import NotFound from "./Pages/NotFound/NotFound";

import Cursor from "./components/Cursor/Cursor";

function App() {
  return (
    <>
      <Cursor />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/courses/:id/learn" element={<CourseLearning />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
