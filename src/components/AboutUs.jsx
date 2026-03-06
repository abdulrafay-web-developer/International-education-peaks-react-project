import React from "react";
import "./About.css"
function AboutUs() {
  return (
    <section className="about-section">
      <h1>About Us</h1>
      <div className="line"></div>

      <div className="about-content">
        <div className="about-box">
          <img src="./images/qt=q_76.webp" alt="Person 1" />
          <h4>Academy Mission Statement</h4>

          <ul>
            <li><a href="#">Touching Hearts</a></li>
            <li>We care for our pupils and lead them to believe in themselves.</li> <br />
            <li><a href="#">Engaging Minds</a></li>
            <li>We inspire our pupils to think creatively...</li> <br />
            <li><a href="#">Nurturing Talents</a></li>
            <li>We will provide stimulating environment...</li>
          </ul>
        </div>

        <div className="about-box">
          <img src="./images/qt=q_76 (1).webp" alt="Person 2" />
          <h4>A Global Approach</h4>
          <ul>
            <li>
              Our team with international exposure ensures that we provide world
              class education...
            </li>
          </ul>
        </div>

        <div className="about-box">
          <img src="./images/qt=q_76 (2).webp" alt="Person 3" />
          <h4>Academy Core Values</h4>
          <ol>
            <li>Commitment to Excellence</li>
            <li>Continuous Improvement</li>
            <li>Integrity</li>
            <li>Resilience</li>
            <li>Respect</li>
            <li>Team Work</li>
            <li>Willingness to Lead and Serve</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
