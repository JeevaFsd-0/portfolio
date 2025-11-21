import React, { useEffect, useState } from "react";
import "./Header.css";
import { Link } from "react-scroll";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton } from "@mui/material";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

const Header = ({ darkMode, setDarkMode }) => {
  const [show, setShow] = useState(true);

  const handleClick = () => setShow(!show);

  const closeMenu = () => {
    return setShow(true);
  };

  return (
    <>
      <div className="header">
        <div className="header__left">
          <div
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <IconButton>
                <WbSunnyOutlinedIcon />
              </IconButton>
            ) : (
              <IconButton>
                <DarkModeOutlinedIcon />
              </IconButton>
            )}
          </div>
          <h1>
            Develop<span>er</span>
          </h1>
        </div>
        <div className="sidebar__icons" onClick={handleClick}>
          {show ? (
            <IconButton>
              <MenuIcon />
            </IconButton>
          ) : (
            <IconButton>
              <CloseIcon />
            </IconButton>
          )}
        </div>
        <div className="header__right__container">
          <div className={show ? "header__right active" : "header__right"}>
            <Link to="about" smooth={true} duration={500}>
              <h4 onClick={closeMenu}>About Me</h4>
            </Link>
            <Link to="expertise" smooth={true} duration={500}>
              <h4 onClick={closeMenu}>Expertise</h4>
            </Link>
            <Link to="projects" smooth={true} duration={500}>
              <h4 onClick={closeMenu}>Projects</h4>
            </Link>
            <Link to="credential" smooth={true} duration={500}>
              <h4 onClick={closeMenu}>Credential</h4>
            </Link>
            <Link to="contact" smooth={true} duration={500}>
              <h4 onClick={closeMenu}>Contact</h4>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
