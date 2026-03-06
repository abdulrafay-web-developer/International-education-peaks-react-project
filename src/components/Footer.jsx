import React from "react";
import "./Footer.css";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";

import { IoIosMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <section id="footer-section">
      <footer>
        <div className="footer-container">
          <div className="footer-section">
            <img src="./images/education logo.png" alt="Educatio Peaks logo" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus mattis nunc aliquam tincidunt est non.</p>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="footer-section" id="footer-place1">
            <h3>Pages</h3>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Why online</a></li>
              <li><a href="#">Courses</a></li>
              <li><a href="#">Career</a></li>
              <li><a href="#">Tutors</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section" id="footer-place2">
            <h3>Utility Pages</h3>
            <ul>
              <li><a href="#">Styleguide</a></li>
              <li><a href="#">Start Here</a></li>
              <li><a href="#">404 Not Found</a></li>
              <li><a href="#">Password Protected</a></li>
              <li><a href="#">Licenses</a></li>
              <li><a href="#">Changelog</a></li>
            </ul>
          </div>

          <div className="footer-section" id="footer-place3">
            <h3>Contact Me</h3>
            <p><IoIosMail />hello@you.com</p>
            <p><FaPhone /> (+92) 300-6119194</p>
          </div>
        </div>

        <hr />
        <div className="footer-bottom">
          <p>&copy; 2025 International Education Peaks. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
}

export default Footer;
