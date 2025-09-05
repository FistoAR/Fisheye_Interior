import React from 'react'
import Navbar from '../Navbar/Navbar'
import Gallerys from '../Gallerys/Gallerys'
import './Gallery.css'

const Gallery = () => {
  return (
    <div>
      <Navbar />
      <div className="gallery-container">
       <Gallerys />
      </div>
    </div>
  )
}

export default Gallery