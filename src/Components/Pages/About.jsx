import React from 'react'
import Navbar from '../Navbar/Navbar'
import AboutPages from '../AboutPages/AboutPages'
import './About.css'

const About = () => {
  return (
    <div className='top-about'>
      <Navbar />
      <AboutPages />
    </div>
  )
}

export default About