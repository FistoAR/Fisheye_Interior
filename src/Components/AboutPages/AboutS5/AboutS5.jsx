import React from "react";
import "./AboutS5.css";

// Replace with your actual image and icons
import team from "./team-image.png";
import iconQuality from "./icon-quality.png";
import iconTime from "./icon-quality.png";
import iconPrice from "./icon-quality.png";
import iconSatisfaction from "./icon-quality.png";

const values = [
  { icon: iconQuality, label: "Quality", percent: "100%" },
  { icon: iconTime, label: "On-Time", percent: "100%" },
  { icon: iconPrice, label: "Best Price", percent: "100%" },
  { icon: iconSatisfaction, label: "Client-Satisfaction", percent: "100%" }
];

const AboutS5 = () => (
  <div className="aboutS5-container">
    <div className="aboutS5-inner">
      <div className="aboutS5-image-col">
        <img src={team} alt="Team working on construction model" className="aboutS5-img" />
      </div>
      <div className="aboutS5-content">
        <h2 className="aboutS5-title">The Core<br />Company Values <span className="aboutS5-excl">!</span></h2>
        <p className="aboutS5-sub">
          To Make This Journey Of Construction A Happy And Hassle-Free Experience By Valuing The Time And Money Of Our Clients And Constructing The House Brick-By-Brick With Love, Attention And Care.
        </p>
        <div className="aboutS5-values-row">
          {values.map((v, i) => (
            <div className="aboutS5-value" key={i}>
              <div className="aboutS5-value-left">
                <img src={v.icon} alt={v.label} className="aboutS5-value-icon" />
                <span>{v.label}</span>
              </div>
              <div className="aboutS5-value-bar-box">
                <div className="aboutS5-value-bar" />
              </div>
              <span className="aboutS5-value-percent">{v.percent}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="fullscreen-border"></div>
    </div>
  </div>
);

export default AboutS5;
