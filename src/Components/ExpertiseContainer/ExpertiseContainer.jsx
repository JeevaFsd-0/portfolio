import React from "react";
import "./ExpertiseContainer.css";
import { Element } from "react-scroll";
import expertiseImage from "../../assets/expertise.jpg";
import LinearProgress from "@mui/material/LinearProgress";

const ExpertiseContainer = () => {
  return (
    <Element className="expertisecontainer" id="expertise">
      <div className="expertisecontainer__image">
        <img src={expertiseImage} alt="" />
      </div>
      <div className="expertisecontainer__text">
      <h2>Expertise</h2>
        <div className="expertisecontainer__skillset">
          <h5>React</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider1">
            <LinearProgress variant="determinate" value={80} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>NodeJs</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider2">
            <LinearProgress variant="determinate" value={60} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>JavaScript</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider3">
            <LinearProgress variant="determinate" value={90} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>TypeScript</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider4">
            <LinearProgress variant="determinate" value={70} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>ExpressJs</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider5">
            <LinearProgress variant="determinate" value={85} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>DSA</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider6">
            <LinearProgress variant="determinate" value={50} />
          </div>
        </div>
        <div className="expertisecontainer__skillset">
          <h5>MongoDB</h5>
          <div className="expertisecontainer__slider expertisecontainer__slider7">
            <LinearProgress variant="determinate" value={90} />
          </div>
        </div>
      </div>
    </Element>
  );
};

export default ExpertiseContainer;
