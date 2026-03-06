import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="header">
      <nav className="navbar">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/why-online" className={({ isActive }) => isActive ? "active" : ""}>Why Online</NavLink>
        <NavLink to="/courses" className={({ isActive }) => isActive ? "active" : ""}>Courses</NavLink>
        <NavLink to="/career" className={({ isActive }) => isActive ? "active" : ""}>Career</NavLink>
        <NavLink to="/tutors" className={({ isActive }) => isActive ? "active" : ""}>Tutors</NavLink>
        <NavLink to="/affiliation" className={({ isActive }) => isActive ? "active" : ""}>Affiliation</NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
