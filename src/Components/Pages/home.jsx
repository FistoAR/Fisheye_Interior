// Home.jsx
import React, { useRef } from 'react';
import Navbar from '../Navbar/Navbar';
import Content from '../Content/Content';
import ContentTwo from '../Contenttwo/Contenttwo';
import ContentFour from '../Contentfour/Contentfour';
import '../Pages/home.css'
import Construction from '../Construction/Construction'
import Project from '../Project/Project';
import LetsTalk from '../LetsTalk/LetsTalk';

const Home = () => {
  const aboutRef = useRef(null);


  const handleScrollTo = (section) => {
    if (section === "about" && aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: "smooth" });
    } 
  };

  return (
    <div>
     
      <Navbar handleScrollTo={handleScrollTo} />
      <div className="home_margin">
      <Construction />
      
      <div ref={aboutRef}><Content /></div>
      <div ><ContentTwo /></div>
      <Project />
      <ContentFour />
      <LetsTalk />
      </div>
    </div>
  );
};

export default Home;
