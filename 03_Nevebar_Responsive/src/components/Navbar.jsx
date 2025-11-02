import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Nevbr.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeDrawer = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <div className="navebar">
        <div className="navebar-logo">Nagare Infotech</div>
        <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
          <button className="close-drawer" onClick={closeDrawer}>
            <FaTimes /> Close
          </button>
          <li>
            <Link to={"/"} onClick={closeDrawer}>
              Home
            </Link>
          </li>
          <li>
            <Link to={"/about"} onClick={closeDrawer}>
              About
            </Link>
          </li>
          <li>
            <Link to={"/contect"} onClick={closeDrawer}>
              Contect
            </Link>
          </li>
          <li>
            <Link to={"/services"} onClick={closeDrawer}>
              Services
            </Link>
          </li>
        </ul>
        <div className="menu-icons" onClick={toggleMenu}>
          {isOpen ? <FaBars /> : <FaBars />}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
