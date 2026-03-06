import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BookCourses from "./pages/BookCourses"; // import add karein

import HeaderTop from "./components/HeaderTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import WhyOnline from "./pages/Whyonline";
import Courses from "./pages/Courses";
import Career from "./pages/Career";
import Tutors from "./pages/Tutors";
import Affiliation from "./pages/Affiliation";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <HeaderTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/why-online" element={<WhyOnline />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/career" element={<Career />} />
        <Route path="/tutors" element={<Tutors />} />
        <Route path="/affiliation" element={<Affiliation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-course" element={<BookCourses />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
