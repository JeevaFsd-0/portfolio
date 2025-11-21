import React from "react";
import "./Contact.css";
import { Element } from "react-scroll";
import {
  Call,
  WhatsApp,
  GitHub,
  Facebook,
  LinkedIn,
  Email,
  LocationOn,
} from "@mui/icons-material";
import IconButton from "@mui/material/IconButton";

const Contact = () => {
  return (
    <Element className="contact" id="contact">
      <h1>Contact</h1>
      <div className="contact__container">
        <p>
          <a
            href="mailto:rpjeeva17@gmail.com"
            target="_blank"
            className="email"
          >
            <IconButton>
              <Email />
            </IconButton>
            rpjeeva17@gmail.com
          </a>
        </p>
        <p>
          <a
            href="https://www.google.com/maps/place/Erode,+Tamil+Nadu/@11.3466233,77.6741971,13z/data=!3m1!4b1!4m6!3m5!1s0x3ba96f46762f4671:0xd97da6e3d9c7f75e!8m2!3d11.3410364!4d77.7171642!16zL20vMDQ3N2hk?entry=ttu&g_ep=EgoyMDI1MTEwNS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            className="location"
          >
            <IconButton>
              <LocationOn />
            </IconButton>
            Erode
          </a>
        </p>
        <div className="contact__icons">
          <a className="phone" href="tel:+919842026698" target="_blank">
            <IconButton>
              <Call />
            </IconButton>
          </a>
          <a
            className="whatsapp"
            href="https://wa.me/919842026698"
            target="_blank"
          >
            <IconButton>
              <WhatsApp />
            </IconButton>
          </a>
          <a
            className="linkedin"
            href="https://www.linkedin.com/in/jeevanantham-p-88437327b/"
            target="_blank"
          >
            <IconButton>
              <LinkedIn />
            </IconButton>
          </a>
          <a
            className="github"
            href="https://github.com/JeevaFsd-0"
            target="_blank"
          >
            <IconButton>
              <GitHub />
            </IconButton>
          </a>
          <a
            className="facebook"
            href="https://www.facebook.com/jeeva.rcp"
            target="_blank"
          >
            <IconButton>
              <Facebook />
            </IconButton>
          </a>
        </div>
      </div>
    </Element>
  );
};

export default Contact;
