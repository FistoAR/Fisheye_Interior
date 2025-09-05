import React, { useEffect, useRef, useState } from "react";
import "./Construction.css";
import ScrollMagic from "scrollmagic";
import Lenis from "@studio-freight/lenis";
import construction from '../Asset/construction.webp';

const Construction = () => {
  const loaderVideoRef = useRef(null);
  const lenisRef = useRef(null);
  const controllerRef = useRef(null);
  const [scrollMoved, setScrollMoved] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollMoved(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const preloader = document.getElementById("preloader");
    // const firstText = document.getElementById("first-text");
    // const secondText = document.getElementById("second-text");

    // firstText.style.opacity = "1";
    // setTimeout(() => {
    //   firstText.style.opacity = "0";
    //   secondText.style.opacity = "1";
    // }, 1000);
    setTimeout(() => {
      if (preloader) preloader.style.display = "none";
    }, 4000);

    const loaderVideo = loaderVideoRef.current;
    if (loaderVideo) {
      document.body.classList.add("overflow-hidden");
      document.documentElement.classList.add("overflow-hidden");
      setTimeout(() => {
        loaderVideo.style.width = "90%";
        loaderVideo.style.height = "90%";
        loaderVideo.style.transform = "translate(-50%, -50%)";
        loaderVideo.style.top = "50%";
        loaderVideo.style.left = "50%";
        loaderVideo.style.position = "fixed";
        loaderVideo.style.borderRadius = "12px";
      }, 2000);
      setTimeout(() => {
        if (window.matchMedia("(max-width: 576px)").matches) {
          Object.assign(loaderVideo.style, {
            width: "220px",
            height: "220px",
            top: "25%",
            left: "24px",
            right: "auto",
            transform: "translate(0%, -25%)",
          });
        } else if (window.matchMedia("(max-width: 767px)").matches) {
          Object.assign(loaderVideo.style, {
            width: "220px",
            height: "220px",
            left: "auto",
            right: "40px",
            transform: "translate(0%, -50%)",
          });
        } else if (window.matchMedia("(max-width: 991px)").matches) {
          Object.assign(loaderVideo.style, {
            width: "310px",
            height: "310px",
            left: "auto",
            right: "40px",
            transform: "translate(0%, -50%)",
          });
        } else if (window.matchMedia("(max-width: 1199px)").matches) {
          Object.assign(loaderVideo.style, {
            width: "400px",
            height: "400px",
            left: "auto",
            right: "60px",
            transform: "translate(0%, -50%)",
          });
        } else if (window.matchMedia("(max-width: 1399px)").matches) {
          Object.assign(loaderVideo.style, {
            width: "450px",
            height: "450px",
            left: "auto",
            right: "80px",
            transform: "translate(0%, -50%)",
          });
        } else {
          Object.assign(loaderVideo.style, {
            width: "500px",
            height: "500px",
            top: "50%",
            left: "auto",
            right: "100px",
            transform: "translate(0%, -50%)",
            position: "absolute",
          });
        }
        document.body.classList.remove("overflow-hidden");
        document.documentElement.classList.remove("overflow-hidden");
      }, 3000);
    }
  }, []);

  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ScrollMagic controller
    const controller = new ScrollMagic.Controller();
    controllerRef.current = controller;

    // Pin sections as required
    new ScrollMagic.Scene({
      triggerElement: "#section2",
      triggerHook: "onEnter",
      duration: "100%",
    })
      .setPin("#section1 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    new ScrollMagic.Scene({
      triggerElement: "#section2",
      triggerHook: "onEnter",
      duration: "200%",
    })
      .setPin("#section2 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    new ScrollMagic.Scene({
      triggerElement: "#section3",
      triggerHook: "onEnter",
      duration: "200%",
    })
      .setPin("#section3 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    new ScrollMagic.Scene({
      triggerElement: "#section4",
      triggerHook: "onEnter",
      duration: "100%",
    })
      .setPin("#section4 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    new ScrollMagic.Scene({
      triggerElement: "#section5",
      triggerHook: "onEnter",
      duration: "100%",
    })
      .setPin("#section5 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    new ScrollMagic.Scene({
      triggerElement: "#section6",
      triggerHook: "onEnter",
      duration: "100%",
    })
      .setPin("#section6 .pinWrapper", { pushFollowers: false })
      .addTo(controller);

    return () => {
      controller.destroy(true);
    };
  }, []);

  return (
    <>
      <section className="events-page">
        {/* Section 1 */}
        <div id="section1" className="event">
          <div className="pinWrapper">
            <div style={{ top: "50%", transform: "translate(100px, -50%)" , }} className="text">
              <h2>CONSTRUCTION</h2>
              <p>Innovative construction solutions for modern living</p>
            </div>
            <div className="image" id="loaderVideo" ref={loaderVideoRef}>
              <img src={construction} alt="Construction" />
            </div>
          </div>
          <div className={`scrollBtn ${scrollMoved ? "move" : ""}`}>
            <h6>scroll</h6>
            <span></span>
          </div>
        </div>

        {/* Section 2 */}
        <div id="section2" className="event">
          <div className="pinWrapper">
            <div className="text">
              <h2>Commercial </h2>
              <p>Designs that drive business success and productivity</p>
            </div>
            <div className="image"></div>
          </div>
        </div>

        {/* Section 3 */}
        <div id="section3" className="event">
          <div className="pinWrapper">
            <div className="text">
              <h2>Crafting Home</h2>
              <p>Creating comfortable and stylish residential spaces.</p>
            </div>
            <div className="image"></div>
          </div>
        </div>

        {/* Section 4 */}
        <div id="section4" className="event">
          <div className="pinWrapper">
            <div className="text">
              <h2>Kitchens</h2>
              <p>Find the perfect office furniture to make your workspace comfortable and productive.</p>
            </div>
            <div className="image"></div>
          </div>
        </div>

        {/* Section 5 */}
        <div id="section5" className="event">
          <div className="pinWrapper">
            <div className="text">
              <h2>Bathrooms</h2>
              <p>Timeless designs for modern lifestyles</p>
            </div>
            <div className="image"></div>
          </div>
        </div>

        {/* Section 6 */}
        <div id="section6" className="event">
          <div className="pinWrapper">
            <div className="text">
              <h2>Office</h2>
              <p>Empowering productivity through smart design</p>
            </div>
            <div className="image"></div>
          </div>
        </div>
      </section>

      {/* Preloader */}
      
    </>
  );
};

export default Construction;
