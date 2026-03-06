import React from "react";
import "./Menetor.css"; // Optional CSS file

function MentorMessage() {
  return (
    <section className="mentors-message">
      <div className="mentors-message-heading">
        <h1>Mentor's Message</h1>
        <div className="line1"></div>

        <div className="img-mentors">
          <a href="#">
            <img src="./images/Pic latest.JPG" alt="Mentor's Picture" />
          </a>
        </div>
      </div>

      <div className="mentors">
        <p>Dear Students, Staff and Parents:</p>

        <p>
          Welcome back IEAian for the new school year! Our commitment at
          International Education Peaks (IEP) is to provide a safe and
          intellectually challenging environment that will empower students to
          become innovative thinkers, creative problem solvers, and inspired
          learners prepared to thrive in the twenty-first century.
        </p>

        <p>
          High standards and expectations for each student in regard to academic
          performance, co-curricular participation, and responsible citizenship
          are the foundation of our school. It is with pride that we hold these
          high standards and ask each of our students to commit to maintaining
          the extraordinary record of achievement and contribution that has been
          the legacy of International Education Peaks students. Full
          participation in academic and co-curricular programs, and a
          willingness to act responsibly within our educational environment, are
          the factors that enable all to have a successful and enjoyable year.
        </p>

        <p>
          Below are our beliefs regarding teaching and learning that we
          developed as part of this process:
        </p>

        <ul>
          <li>Create opportunities for intellectual risk-taking, collaboration, and problem-solving.</li>
          <li>Integrate innovative technological tools to enhance learning.</li>
          <li>Collaborate to design assessments that promote twenty-first-century skills.</li>
        </ul>

        <p>
          In conclusion, I wish you all a wonderful school year. If I can be of
          any assistance, please contact me at{" "}
          <a href="mailto:iepinstitute2024@gmail.com">
            iepinstitute2024@gmail.com
          </a>
          . I am honored to be associated with International Education Peaks
          (IEP).
        </p>

        <p>Sincerely,</p>
        <p><strong>Dr. Abdul Qadoos</strong></p>
        <p>International Education Peaks</p>
        <p>Building Pakistan's future by educating and nurturing one kid at a time</p>
      </div>
    </section>
  );
}

export default MentorMessage;
