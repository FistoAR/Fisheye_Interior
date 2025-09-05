// src/Components/Navbar/Navbar.jsx
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../Header/interior logo_png.png";

const Navbar = ({ handleScrollTo }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const onLinkClick = (section) => {
    if (handleScrollTo) handleScrollTo(section);
    setMenuOpen(false);
  };

  return (
    <div className="navbar-head">
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo">
            <img src={logo} alt="Logo" />
          </div>
          <div className={`nav-links${menuOpen ? " open" : ""}`}>
            <Link to="/" onClick={() => onLinkClick("home")}><span>Home</span></Link>
            <Link to="/about"><span>About us</span></Link>
            <Link to="/gallery" ><span>Gallery</span></Link>
            <Link to="/construction"><span>Contruction</span> </Link>
            <Link to="/contact"><span>Contact us</span></Link>
          </div>
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
