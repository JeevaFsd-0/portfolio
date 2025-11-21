import React from "react";
import "./TopContainer.css";
import { Element } from "react-scroll";
import TopContent from "../TopContent/TopContent";

import image from "../../assets/image.png";

const TopContainer = () => {
  return (
    <Element name="about" className="topcontainer">
      <img src={image} alt="" srcSet="" />
      <TopContent />
    </Element>
  );
};

export default TopContainer;