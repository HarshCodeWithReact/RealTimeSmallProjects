import React from "react";
import "./Nevbar.css";
import logo from "../../assets/logo.png";
import Search_icon from "../../assets/Search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
const Nevbar = () => {
  return (
    <div className="nevbar">
      <div className="nevbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Showes</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse & Language </li>
        </ul>
      </div>
      <div className="nevbar-right">
        <img src={Search_icon} alt="" className="icons" />
        <p>Children</p>
        <img src={bell_icon} alt="" className="icons" />
        <div className="nevbar-profile">
          <img src={profile_img} alt="" className="profile" />
          <img src={caret_icon} alt="" />
          <div className="dropdown">
            <p>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nevbar;
