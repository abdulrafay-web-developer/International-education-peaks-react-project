import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [emailError, setEmailError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null); // FAQ toggle state

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (!email.includes("@")) {
      setEmailError(true);
    } else {
      setEmailError(false);
      alert("Message sent successfully!");
      e.target.reset();
    }
  };

  const faqData = [
    {
      question: "Are you open for freelance / contract work?",
      answer: "Yes, I am open for freelance and contract work depending on the project scope and timeline."
    },
    {
      question: "Are you open for design collaborations?",
      answer: "Yes, I love collaborating with other designers to create unique projects."
    },
    {
      question: "Are you open for guest posts on your blog?",
      answer: "Definitely! Feel free to send me a message with your topic ideas."
    },
    {
      question: "Are you currently looking for full-time roles?",
      answer: "I'm currently focusing on freelance projects, but I am open to exciting opportunities."
    },
    {
      question: "What’s your past experience in design?",
      answer: "I have 5+ years of experience working on web and graphic design projects for various clients."
    }
  ];

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Close if same clicked
    } else {
      setActiveIndex(index); // Open clicked FAQ
    }
  };

  return (
    <div className="contact-page1">
      <header>
        <h1>Contact me</h1>
        <p>
          Egestas dui id ornare arcu odio. Ornare lectus sit amet est placerat in egestas erat <br />
          imperdiet aenean vel elit scelerisque mauris pellentesque.
        </p>
      </header>

      <div className="contact-form1">
        <form id="contactForm1" onSubmit={handleSubmit}>
          <div className="form-row1">
            <div className="form-group1">
              <label htmlFor="name">Name*</label>
              <input type="text" id="name" name="name" placeholder="Full Name" required />
            </div>
            <div className="form-group1">
              <label htmlFor="email">Email Address*</label>
              <input type="email" id="email" name="email" placeholder="contact@you.com" required />
              {emailError && (
                <div className="error-message1" style={{ color: "red" }}>
                  Please enter a valid email address with "@" symbol.
                </div>
              )}
            </div>
          </div>

          <div className="form-row1">
            <div className="form-group1">
              <label htmlFor="phone">Phone</label>
              <input type="tel" id="phone" name="phone" placeholder="(+92) 300-6119194" />
            </div>
            <div className="form-group1">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Ex. New Project" />
            </div>
          </div>

          <div className="form-group1">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder="Please write your message..." />
          </div>

          <button type="submit" id="submit-btn">Send Message</button>
        </form>
      </div>

      <br /><br /><hr /><br /><br />

      <div className="faq-section1">
        <h2>Frequently Asked Questions</h2>

        {faqData.map((item, index) => (
          <div
            className={`faq-item1 ${activeIndex === index ? "active" : ""}`}
            key={index}
          >
            <div className="faq-question1" onClick={() => toggleFAQ(index)}>
              <span className="faq-icon1">+</span>
              <p>{item.question}</p>
            </div>
            <div className="faq-answer1">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contact;
