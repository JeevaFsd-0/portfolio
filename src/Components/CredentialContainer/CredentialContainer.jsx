import React from "react";
import "./CredentialContainer.css";
import { Element } from "react-scroll";
import credential from "../../assets/credentials/Capture.PNG";
import credential2 from "../../assets/credentials/Capture2.PNG";

const CredentialContainer = () => {
  return (
    <Element className="credentialcontainer" id="credential">
      <h1>Credential</h1>   
      <h3>All Credentials available Here</h3>
      <div className="credentialcontainer__image">
        <a
          className="image1"
          href="https://www.linkedin.com/posts/jeevanantham-p-88437327b_mernstack-webdeveloper-illinoistech-activity-7140679385472282624-LOPE?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEQ4JCQBj0lbV15a-55AIL1g_GMUggSQxbc"
          target="_blank"
        >
          <img src={credential} alt="image" srcSet="" />
        </a>
        <a
          className="image2"
          href="https://www.linkedin.com/in/jeevanantham-p-88437327b/details/certifications/"
          target="_blank"
        >
          <img src={credential2} alt="image" />
        </a>
      </div>
    </Element>
  );
};

export default CredentialContainer;
