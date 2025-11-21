import React from "react";
import "./ProjectContainer.css";
import { Element } from "react-scroll";
import analog from "../../assets/projectImages/analog.png";
import mealFinder from "../../assets/projectImages/mealfinder.PNG";
import debitcard from "../../assets/projectImages/debitcard.PNG";
import newyear from "../../assets/projectImages/newyear.PNG";
import popup from "../../assets/projectImages/popup.PNG";
import calculator from "../../assets/projectImages/calculator.PNG";
import userForm from "../../assets/projectImages/userForm.png";
import loginForm from "../../assets/projectImages/loginForm.png";

import Project from "../Project/Project";

const ProjectContainer = () => {
  const projects = [
    {
      img: mealFinder,
      title: "Mealfinder",
      desc: "Search your favorite Meals",
      link: "https://courageous-capybara-ae1067.netlify.app/",
    },
    {
      img: analog,
      title: "Analog Clock",
      desc: "Clock with different Themes",
      link: "https://steady-kataifi-f14eca.netlify.app/",
    },
    {
      img: debitcard,
      title: "Debitcard",
      desc: "Fliping Debitcard",
      link: "https://marvelous-granita-54f55f.netlify.app/",
    },
    {
      img: newyear,
      title: "Newyear Countdown",
      desc: "Count a next Newyear",
      link: "https://amazing-manatee-a63921.netlify.app/",
    },
    {
      img: popup,
      title: "Popup Message",
      desc: "Send a Popup Message",
      link: "https://joyful-rolypoly-eece62.netlify.app/",
    },
    {
      img: userForm,
      title: "User Form",
      desc: "Management User Details",
      link: "https://endearing-platypus-a180a0.netlify.app/",
    },
    {
      img: calculator,
      title: "Calculator",
      desc: "Calculate your Accounts",
      link: "https://prismatic-klepon-40a009.netlify.app/",
    },
    {
      img: loginForm,
      title: "Login Form",
      desc: "Authenticate to Login Users",
      link: "https://lustrous-stardust-7c7d12.netlify.app/",
    },
  ];

  return (
    <Element className="projectcontainer" id="projects">
      <h1>Projects</h1>
      <p>Here are some projects which I done for making lives of people easy</p>
      <div className="projectcontainer__projects">
        {projects.map((project, index) => {
          return (
            <Project
              key={index}
              img={project.img}
              title={project.title}
              desc={project.desc}
              link={project.link}
            />
          );
        })}
      </div>
    </Element>
  );
};

export default ProjectContainer;
