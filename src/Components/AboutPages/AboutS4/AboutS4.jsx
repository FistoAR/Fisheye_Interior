import React from "react";
import "./AboutS4.css";
import logo from "./interior logo_png.png"; // Central logo import
import topImage from "./living-room.png"; // Replace with your image file
import bottomImage from "./office-room.png"; // Replace with your image file

// Example SVG or image placeholders for card icons
import MissionIcon from "./mission.svg";
import ValueIcon from "./value.svg";
import VisionIcon from "./vision.svg";
import CommitmentIcon from "./commitment.svg";


import rborder from './Rborder.png'
import lborder from './lborder.png'


const cards = [
  {
    title: "OUR MISSION",
    text: "We Aspire To Present The Customers What They Really Want By Quenching Their Thirst For A Phenomenal Experience Through Quality Construction And Employee Happiness",
    icon: MissionIcon,
  },
  {
    title: "OUR VALUE",
    text: "We Have Successfully Conceptualized And Completed The Construction & Interior Designs Of Numerous Residential And Architectural Projects",
    icon: ValueIcon
  },
  {
    title: "OUR VISION",
    text: "To Be The Primary Choice For Our Customers Across All Realty Verticals By Ubiquitously Addressing Their Needs",
    icon: VisionIcon
  },
  {
    title: "OUR COMMITMENT",
    text: "We Are Dedicated To Delivering Exceptional Solutions That Blend Innovation, Quality, And Trust. By Focusing On Customer Satisfaction And Long-Term Relationships.",
    icon: CommitmentIcon
  }
];

const AboutS4 = () => (
  <div className="aboutS4-container">
    <div className="aboutS4-grid">
      <div className="aboutS4-card aboutS4-card--mission">
        <img src={rborder} alt="" className="rborder" />
        <img src={cards[0].icon} alt="" className="aboutS4-icon" />
        <h3>{cards[0].title}</h3>
        <p>{cards[0].text}</p>
        <img src={lborder} alt="" className="lborder" />
      </div>
      <div className="aboutS4-center">
        <img src={topImage} alt="Top Room" className="aboutS4-img" />
        <div className="aboutS4-logo">
          <img src={logo} alt="Fisheye Interior Logo" />
          <div className="aboutS4-brand">
          </div>
        </div>
        <img src={bottomImage} alt="Bottom Room" className="aboutS4-img-bt" />
      </div>
      <div className="aboutS4-card aboutS4-card--value">
           <img src={rborder} alt="" className="rborder" />
        <img src={cards[1].icon} alt="" className="aboutS4-icon" />
        <h3>{cards[1].title}</h3>
        <p>{cards[1].text}</p>
        <img src={lborder} alt="" className="lborder" />
      </div>
      <div className="aboutS4-card aboutS4-card--vision">
           <img src={rborder} alt="" className="rborder" />
        <img src={cards[2].icon} alt="" className="aboutS4-icon" />
        <h3>{cards[2].title}</h3>
        <p>{cards[2].text}</p>
        <img src={lborder} alt="" className="lborder" />
      </div>
      <div className="aboutS4-card aboutS4-card--commitment">
           <img src={rborder} alt="" className="rborder" />
        <img src={cards[3].icon} alt="" className="aboutS4-icon" />
        <h3>{cards[3].title}</h3>
        <p>{cards[3].text}</p>
        <img src={lborder} alt="" className="lborder" />
      </div>
    </div>
  </div>
);

export default AboutS4;
