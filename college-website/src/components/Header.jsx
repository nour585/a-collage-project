import React from "react";
import { Link } from "react-router-dom"; // لو بتستخدمي React Router
import './HeaderFooter.css';


const Header = () => {
  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl d-flex align-items-center justify-content-between">

        {/* Side Buttons */}
        <div className="side-buttons">
          <a href="https://example.com/graduation" target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-graduation-cap"></i>
            <span>Alumni Application</span>
          </a>

          <a href="https://example.com/form" target="_blank" rel="noopener noreferrer">
            <i className="fa-regular fa-clipboard"></i>
            <span>Student Survey</span>
          </a>

          <a href="https://example.com/handshake" target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-handshake"></i>
            <span>Graduate</span>
          </a>
        </div>

        {/* Navbar */}
        <nav id="navmenu" className="navmenu">
          <ul>
            {/* Logo */}
            <li>
              <Link to="/" className="logo d-flex align-items-center">
                <img src="./assets/img/the new.png" alt="College Logo" className="logo-img" />
              </Link>
            </li>

            {/* Team */}
            <li><Link to="/ourteam">Team</Link></li>

            {/* Faculties Dropdown */}
            <li className="dropdown">
              <a href="#"><span>Faculties</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul className="dropdown-scroll">
                <li><Link to="/faculty1">Faculty of Pharmacy</Link></li>
                <li><Link to="/faculty2">Faculty of Dentistry</Link></li>
                <li><Link to="/faculty3">Faculty of Engineering</Link></li>
                <li><Link to="/faculty4">Faculty of Financial and Administrative Science</Link></li>
                <li><Link to="/faculty5">Faculty of Languages & Translation</Link></li>
                <li><Link to="/faculty6">Faculty of Legal Studies and International Transactions</Link></li>
                <li><Link to="/faculty7">Faculty of Tourism and Hotels Management</Link></li>
                <li><Link to="/faculty8">Faculty of Physical Therapy</Link></li>
                <li><Link to="/faculty9">Faculty of Mass Communication</Link></li>
                <li><Link to="/faculty10">Faculty of Applied Health Sciences Technology</Link></li>
                <li><Link to="/faculty11">Faculty of Arts and Design</Link></li>
                <li><Link to="/faculty12">Faculty of Computer Science & AI</Link></li>
              </ul>
            </li>

            {/* Direct Pages */}
            <li><Link to="/alumni">Alumni</Link></li>
            <li><Link to="/student">Student</Link></li>
            <li><Link to="/staff">Staff</Link></li>
            <li><Link to="/career">Career</Link></li>
            <li><Link to="/library">Library</Link></li>

            {/* Admissions Dropdown */}
            <li className="dropdown">
              <a href="#"><span>Admissions</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul>
                <li><Link to="#">Enrollment Process</Link></li>
                <li><Link to="#">Requirements And Credentials</Link></li>
                <li><Link to="#">Tuition Fees</Link></li>
                <li><Link to="#">PUA Rules and Regulations</Link></li>
                <li><Link to="#">Academic Calendar</Link></li>
              </ul>
            </li>

            {/* Arabic Page */}
            <li><Link to="/arabic">العربية</Link></li>

            {/* Search Icon */}
            <li className="search-icon">
              <a href="#"><i className="bi bi-search"></i></a>
            </li>
          </ul>

          {/* Mobile Nav Toggle */}
          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>

        {/* Search Box */}
        <div id="search-box">
          <input type="text" placeholder="Search..." />
          <button type="submit">Go</button>
        </div>

      </div>
    </header>
  );
};

export default Header;
