import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import TopContainer from "./Components/TopContainer/TopContainer";
import ExpertiseContainer from "./Components/ExpertiseContainer/ExpertiseContainer";
import ProjectContainer from "./Components/ProjectContainer/ProjectContainer";
import CredentialContainer from "./Components/CredentialContainer/CredentialContainer";
import Contact from "./Components/Contact/Contact";

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark-theme");
    else document.body.classList.remove("dark-theme");
  }, [darkMode]);

  return (
    <div className="main-content">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <TopContainer />
      <ExpertiseContainer />
      <ProjectContainer />
      <CredentialContainer />
      <Contact />
    </div>
  );
};

export default App;
