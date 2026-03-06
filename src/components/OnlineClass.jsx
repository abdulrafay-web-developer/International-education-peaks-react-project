import React from "react";
import "./OnlineClass.css";
function OnlineClass() {
  return (
    <section className="online-class">
      <div className="online-class-section">
        <h1>Online Classes to support Knwoledge</h1>

        <div className="img-boy">
          <a href="#">
            <img src="./images/qt=q_98.webp" alt="" />
          </a>
        </div>

        <div className="online">
          <h2>Online class</h2>
          <h4>Study at school and revise at home.</h4>
          <h4>I.E.P - Online Classes</h4>
          <p>When : Anytime at your convenience</p>
          <p>
            Where : At <a href="#">www.iep.com</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default OnlineClass;
