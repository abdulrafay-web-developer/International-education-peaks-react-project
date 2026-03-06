import React from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

// Faculties with fees
const faculties = [
  {
    title: "BUSINESS FACULTY",
    courses: [
      { name: "E-Commerce", fee: 45000 },
      { name: "Import Export (International Trade)", fee: 55000 },
      { name: "Human Resources", fee: 50000 },
      { name: "Marketing", fee: 48000 },
      { name: "Life Coaching", fee: 40000 },
      { name: "Advertising", fee: 42000 },
      { name: "PA & Executive Secretarial", fee: 47000 },
      { name: "Sales Training", fee: 38000 },
      { name: "Real Estate", fee: 52000 },
      { name: "Travel & Tourism", fee: 46000 },
      { name: "Catering & Cooking", fee: 44000 },
      { name: "Master of Business Administration", fee: 120000 },
    ],
  },
  {
    title: "MANAGEMENT FACULTY",
    courses: [
      { name: "Hospitality Management", fee: 60000 },
      { name: "Sports Management", fee: 58000 },
      { name: "Project Management", fee: 65000 },
      { name: "Retail Management", fee: 50000 },
      { name: "Frontline Management", fee: 48000 },
      { name: "Business Management", fee: 62000 },
    ],
  },
  {
    title: "DESIGN FACULTY",
    courses: [
      { name: "Fashion Design", fee: 70000 },
      { name: "Fashion Styling & Image Consultant", fee: 65000 },
      { name: "Interior Design & Decoration", fee: 75000 },
      { name: "Jewelry Design", fee: 55000 },
      { name: "Floristry", fee: 45000 },
      { name: "Landscaping", fee: 50000 },
      { name: "Horticulture", fee: 48000 },
      { name: "Photography", fee: 60000 },
    ],
  },
  // ... baaki faculties same format me
];

export default function CourseList() {
  const navigate = useNavigate(); // ✅ Hook component ke andar

  return (
    <div className="page">
      {/* HERO */}
      <div className="hero1">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="breadcrumb">Home ▸ Course List</p>
          <h1>Course List</h1>
          <span>CHOOSE YOUR NEW COURSES</span>
        </div>
      </div>

      <div className="container">
        <p className="intro-title">
          Discover your future with International Education Peaks.
        </p>
        <p className="intro-text">
          We offer over 25 accredited online courses in a broad range of subjects
          across many different faculties.
        </p>

        {/* Courses Listing */}
        {faculties.map((faculty, i) => (
          <div className="faculty-box" key={i}>
            <div className="faculty-header">{faculty.title}</div>
            {faculty.courses.map((course, j) => (
              <div className="course-row" key={j}>
                <div className="course-name">➜ {course.name}</div>
                <div className="course-actions">
                  <button className="info-btn">i</button>

                  {/* BOOK NOW Button with navigate */}
                  <button
  className="book-btn"
  onClick={() => {
    const originalFee = course.fee;
    const discount = 25;
    const discountedFee = originalFee - (originalFee * discount) / 100;

    navigate("/book-course", {
      state: {
        courseName: course.name,
        originalFee: originalFee,     // 👈 original price
        courseFee: discountedFee,     // 👈 discounted price
        discount: discount            // 👈 25%
      },
    });
  }}
>
  BOOK NOW &gt;
</button>

                </div>
              </div>
            ))}
          </div>
        ))}

        {/* INFO SECTIONS */}
        <div className="info-section">
          <div className="info-header">Achieve your goals with the right course for you</div>
          <p>
            Our courses will provide you with a strong skill set within your
            chosen subject and the tools you need to progress in your career.
          </p>
        </div>

        <div className="info-section">
          <div className="info-header">Gain in-demand skills and knowledge</div>
          <p>
            As a pioneer in distance learning, you can enjoy a quality learning
            experience with high student satisfaction.
          </p>
        </div>

        <div className="info-section">
          <div className="info-header">Enjoy truly flexible learning</div>
          <p>
            Learn at your own pace, at a time and place that suits your
            lifestyle.
          </p>
        </div>
      </div>

      {/* Chat Button */}
      <div
        className="chat-btn"
        onClick={() => navigate("/contact")}
      >
        💬
      </div>
    </div>
  );
}
