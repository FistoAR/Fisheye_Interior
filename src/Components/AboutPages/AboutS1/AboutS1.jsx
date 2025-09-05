import React from 'react'
import './AboutS1.css'
import aboutS1BG from '../AboutS1/house.jpg'

const AboutS1 = () => {
  return (
    <div className='aboutS1-container'>
        <img src={aboutS1BG} alt="" className='S1BG-img'/>
        <div className='aboutS1-title'>YOUR DREAM <br />WE BUILD....</div>
    </div>
  )
}

export default AboutS1