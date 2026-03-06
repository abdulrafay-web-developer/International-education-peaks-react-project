import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./BookCourses.css";
import { GiConfirmed } from "react-icons/gi";

export default function BookCourse() {
  const { state } = useLocation();
  const [step, setStep] = useState(1);
  
  // Course details from navigation or defaults
  const courseName = state?.courseName || "Web Development Fundamentals";
  const courseFee = state?.courseFee || 15000;
  const originalFee = state?.originalFee || 20000;
  const teacherName = state?.teacherName || "Dr.Abdul Qadoos";
  const teacherRole = state?.teacherRole || "Senior Instructer";
  const courseDuration = state?.courseDuration || "12 Weeks";
  const courseLevel = state?.courseLevel || "Intermediate/Bechelor";
  const discount = state?.discount || 25;
  const discountAmount = originalFee - courseFee;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    education: "",
    experience: "",
    agreeTerms: false,
    receiveUpdates: true
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Process enrollment
      alert(`Enrollment successful for ${courseName}!`);
      setStep(3);
    }
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString('en-PK');
  };

  return (
    <div className="modern-enrollment">
      {/* Header */}
      <header className="enrollment-header">
        <div className="container">
          {/* <img src="./images/courses.jfif" alt="" /> */}
          <h1>Enroll in Course</h1>
          <p>Secure your spot in just a few steps</p>
        </div>
      </header>

      <div className="container main-content">
        <div className="enrollment-wrapper">
          {/* Progress Bar */}
          <div className="progress-bar">
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>
                <div className="step-circle">1</div>
                <span className="step-label">Course Details</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}>
                <div className="step-circle">2</div>
                <span className="step-label">Personal Info</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}>
                <div className="step-circle">3</div>
                <span className="step-label">Confirmation</span>
              </div>
            </div>
          </div>

          <div className="enrollment-grid">
            {/* Left Column - Course Info */}
            <div className="course-info-section">
              <div className="course-card">
                <div className="course-badge">Enrolling</div>
                
                <div className="course-header">
                  <h2>{courseName}</h2>
                  <div className="course-meta">
                    <span className="meta-item">⏱️ {courseDuration}</span>
                    <span className="meta-item">📊 {courseLevel}</span>
                  </div>
                </div>

                {/* Instructor Info */}
                <div className="instructor-card">
                  <div className="instructor-header">
                    <h3>Your Instructor</h3>
                  </div>
                  <div className="instructor-details">
                    <div className="instructor-avatar">
                      {teacherName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="instructor-info">
                      <h4>{teacherName}</h4>
                      <p className="instructor-role">{teacherRole}</p>
                      <div className="instructor-stats">
                        <span className="stat">⭐ 4.9 Rating</span>
                        <span className="stat">👨‍🎓 500+ Students</span>
                        <span className="stat">🎯 10+ Years Exp</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Details */}
                <div className="price-card">
                  <h3>Payment Details</h3>
                  
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>Original Price</span>
                      <span className="original-price">Rs. {formatCurrency(originalFee)}</span>
                    </div>
                    
                    <div className="price-row discount">
                      <span>
                        <span className="discount-badge">{discount}% OFF</span>
                        Discount
                      </span>
                      <span className="discount-amount">- Rs. {formatCurrency(discountAmount)}</span>
                    </div>
                    
                    <div className="divider"></div>
                    
                    <div className="price-row total">
                      <span>Total Amount</span>
                      <span className="total-price">Rs. {formatCurrency(courseFee)}</span>
                    </div>
                  </div>
                  
                  <div className="savings-banner">
                    <div className="savings-icon">💰</div>
                    <div>
                      <div className="savings-title">You Save Rs. {formatCurrency(discountAmount)}</div>
                      <div className="savings-subtitle">Limited time offer</div>
                    </div>
                  </div>
                </div>

                {/* Course Features */}
                <div className="features-card">
                  <h3>Course Includes</h3>
                  <ul className="features-list">
                    <li>✅ Lifetime access to course materials</li>
                    <li>✅ Certificate of completion</li>
                    <li>✅ 24/7 instructor support</li>
                    <li>✅ Downloadable resources</li>
                    <li>✅ Real-world projects</li>
                    <li>✅ Career guidance</li>
                  </ul>
                </div>
              </div>

              {/* Support Section */}
              <div className="support-section">
                <div className="support-icon">❓</div>
                <h4>Need Help?</h4>
                <p>Our support team is here to assist you</p>
                <button className="support-button">
                  Contact Support
                </button>
              </div>
            </div>

            {/* Right Column - Enrollment Form */}
            <div className="enrollment-form-section">
              {step === 1 && (
                <div className="step-content">
                  <h2>Review Course Details</h2>
                  <p className="step-description">
                    Please review your selected course and instructor details before proceeding.
                  </p>
                  
                  <div className="review-card">
                    <div className="review-section">
                      <h4>Course Summary</h4>
                      <div className="review-item">
                        <span>Course Name:</span>
                        <strong>{courseName}</strong>
                      </div>
                      <div className="review-item">
                        <span>Instructor:</span>
                        <strong>{teacherName}</strong>
                      </div>
                      <div className="review-item">
                        <span>Duration:</span>
                        <strong>{courseDuration}</strong>
                      </div>
                      <div className="review-item">
                        <span>Level:</span>
                        <strong>{courseLevel}</strong>
                      </div>
                    </div>
                    
                    <div className="review-section">
                      <h4>Payment Summary</h4>
                      <div className="review-item">
                        <span>Original Price:</span>
                        <span className="original">Rs. {formatCurrency(originalFee)}</span>
                      </div>
                      <div className="review-item">
                        <span>Discount ({discount}%):</span>
                        <span className="discount">- Rs. {formatCurrency(discountAmount)}</span>
                      </div>
                      <div className="review-item total">
                        <span>Final Price:</span>
                        <span className="final-price">Rs. {formatCurrency(courseFee)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="primary-button" onClick={() => setStep(2)}>
                    Continue to Enrollment
                    <span className="button-icon">→</span>
                  </button>
                </div>
              )}

              {step === 2 && (
                <form className="step-content" onSubmit={handleSubmit}>
                  <h2>Student Information</h2>
                  <p className="step-description">
                    Please provide your details to complete the enrollment process.
                  </p>
                  
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+92 300 1234567"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Country</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                      >
                        <option value="">Select your country</option>
                        <option value="pakistan">Pakistan</option>
                        <option value="india">India</option>
                        <option value="usa">United States</option>
                        <option value="uk">United Kingdom</option>
                        <option value="uae">United Arab Emirates</option>
                      </select>
                    </div>
                    
                    <div className="form-group full-width">
                      <label>Educational Background</label>
                      <select
                        name="education"
                        value={formData.education}
                        onChange={handleInputChange}
                      >
                        <option value="">Select education level</option>
                        <option value="highschool">High School</option>
                        <option value="bachelor">Bachelor's Degree</option>
                        <option value="master">Master's Degree</option>
                        <option value="phd">PhD</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div className="form-group full-width">
                      <label>Prior Experience (Optional)</label>
                      <textarea
                        name="experience"
                        placeholder="Briefly describe any relevant experience..."
                        rows="3"
                        value={formData.experience}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  
                  <div className="terms-container">
                    <div className="terms-check">
                      <input
                        type="checkbox"
                        id="terms"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        required
                      />
                      <label htmlFor="terms">
                        I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a> *
                      </label>
                    </div>
                    
                    <div className="terms-check">
                      <input
                        type="checkbox"
                        id="updates"
                        name="receiveUpdates"
                        checked={formData.receiveUpdates}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="updates">
                        Receive course updates and newsletters
                      </label>
                    </div>
                  </div>
                  
                  <div className="form-actions">
                    <button type="button" className="secondary-button" onClick={() => setStep(1)}>
                      ← Back
                    </button>
                    <button type="submit" className="primary-button">
                      Complete Enrollment
                      <span className="button-icon">✓</span>
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="step-content confirmation-step">
                  <div className="confirmation-icon"><GiConfirmed /></div>
                  <h2>Enrollment Successful!</h2>
                  <p className="confirmation-message">
                    Congratulations! You have successfully enrolled in <strong>{courseName}</strong>.
                  </p>
                  
                  <div className="confirmation-details">
                    <div className="detail-card">
                      <h4>Enrollment Summary</h4>
                      <div className="detail-item">
                        <span>Course:</span>
                        <strong>{courseName}</strong>
                      </div>
                      <div className="detail-item">
                        <span>Instructor:</span>
                        <strong>{teacherName}</strong>
                      </div>
                      <div className="detail-item">
                        <span>Amount Paid:</span>
                        <strong className="price">Rs. {formatCurrency(courseFee)}</strong>
                      </div>
                      <div className="detail-item">
                        <span>You Saved:</span>
                        <strong className="savings">Rs. {formatCurrency(discountAmount)}</strong>
                      </div>
                      <div className="detail-item">
                        <span>Enrollment ID:</span>
                        <code className="enrollment-id">
                          ENR-{Math.random().toString(36).substr(2, 8).toUpperCase()}
                        </code>
                      </div>
                    </div>
                    
                    <div className="detail-card">
                      <h4>Next Steps</h4>
                      <ul className="next-steps">
                        <li>Check your email for enrollment confirmation</li>
                        <li>Complete payment within 48 hours</li>
                        <li>Access course materials on start date</li>
                        <li>Join the student community</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="confirmation-actions">
                    <button className="primary-button" onClick={() => window.location.href = '/'}>
                      Go to Dashboard
                    </button>
                    <button className="secondary-button">
                      Download Invoice
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}