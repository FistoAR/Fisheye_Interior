import React from 'react'
import './ContactTop.css'
import aboutS1BG from '../ContactTop/house.jpg'

const AboutS1 = () => {
  return (
    <div className='ContactTop-container'>
        <img src={aboutS1BG} alt="" className='ContactTop-img'/>
        <div className='ContactTop-title'>YOUR DREAM <br />WE BUILD....</div>
    </div>
  )
}

export default AboutS1