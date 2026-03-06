import React from "react";
import "./Message.css";
function Message() {
  return (
    <section className="about">
      <div className="section">
        <h1>Message to Students, Teachers & Parents</h1>

        <div className="video-container">
          <iframe
            src="./images/student_experience_v2_update2.mp4 (720p).mp4"
            allowFullScreen
          ></iframe>
        </div>

        <p className="description">
          Message from International Education Peaks President and Mentor Abdul
          Qados to provide insight into the value of Education as well as how to
          deal with this difficult time and how to keep our kids motivated to
          learn with so many distractions.
        </p>
      </div>
    </section>
  );
}

export default Message;
