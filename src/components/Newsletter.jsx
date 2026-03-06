import React from "react";
import "./Newsletter.css";
import { FaArrowRight } from "react-icons/fa";

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-1">
        <h2>
          Sign up to our <br /> newsletter
        </h2>
        <p>Stay updated with the latest courses<br/> and educational opportunities. Sign up <br/> now to never miss an update!
        </p>
      </div>

      <div className="newsletter-2">
        <input type="text" placeholder="user@gmail.com" />
        <button className="search-btn">
          <FaArrowRight /> Sign up
        </button>
      </div>
    </section>
  );
}

export default Newsletter;
