import React from "react";
import "./TopContent.css";
import { Link } from "react-scroll";

const TopContent = () => {
  return (
    <div className="topcontent">
      <div className="topcontent__container">
        <h1>Mr.Jeevanantham</h1>
        <p>A Professional MERN Stack Developer</p>
        <div className="buttoncontainer">
          <a href="https://drive.google.com/file/d/1kAwcaroil1gdhKnpdZr7QpCnbG0fRPgD/view?usp=drive_link" target="_blank">
            <button className="topcontent__downloadButton">Download CV</button>
          </a>
          <Link to="projects" smooth={true} duration={500}>
            <button className="topcontent__workButton">My Work</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopContent;
