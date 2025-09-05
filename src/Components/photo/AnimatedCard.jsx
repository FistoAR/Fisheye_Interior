import React, { useEffect } from "react";
import "./AnimatedCard.css";
import Splitting from "splitting";
import { gsap } from "gsap";

const AnimatedCard = () => {
  useEffect(() => {
    // Initialize Splitting.js
    Splitting({ whitespace: true });

    // GSAP animation
    const tl = gsap.timeline({});
    tl.to(".split-text .char", {
      x: 0,
      opacity: 1,
      duration: 1,
      delay: 0.5,
      stagger: {
        amount: 1.5,
        from: "start",
      },
    }).to(
      ".card img",
      {
        filter: "brightness(1)",
        clipPath: "circle(25rem at 82% 82%)",
        scale: 1,
        duration: 3,
        ease: "expo.inOut",
      },
      "-=2"
    );
  }, []);

  return (
    <div className="card">
      <img
        className="card-image"
        src="https://assets.codepen.io/4787486/man-in-suit-portrait.jpg"
        alt="Man in suit"
      />
      <div className="text">
        <h1 className="split-text" data-splitting>
          You can't go wrong
          <br />
          with the right shoes
        </h1>
      </div>
    </div>
  );
};

export default AnimatedCard;
