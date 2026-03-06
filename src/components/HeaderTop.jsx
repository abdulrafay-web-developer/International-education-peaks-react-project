import React from "react";
import "./HeaderTop.css";
import { BsSearch } from "react-icons/bs";

function HeaderTop() {
  return (
    <div className="header1" id="header1">
      <div className="header1-top">
        <div className="logo">
          <img src="./images/education logo.png" alt="Academic Logo" />
          <div className="title">
            <pre>Study In International <br /> Education Peaks</pre>
          </div>
        </div>

        <div className="actions">
          <div className="search">
            <input type="text" placeholder="Search" />
            <button className="IoSearch"><BsSearch /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderTop;
