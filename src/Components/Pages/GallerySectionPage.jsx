import React from "react";
import { useParams } from "react-router-dom";
import { galleries } from "../Gallerys/Gallerys"; // Import the gallery data
import Navbar from "../Navbar/Navbar";
import './GallerySectionPage.css'; // Import the CSS for styling


const GallerySectionPage = () => {
  const { id } = useParams();
  const section = galleries.find(sec => sec.id === parseInt(id, 10));

  if (!section) return <div>Gallery not found</div>;

  return (
    <div className="gallery-section-page">
        <Navbar />
        <div className="gallery-section-head">
      <h4>{section.title}</h4>
      <p>{section.para}</p>
      <div className="gallery-grid">
        {section.images.map((img, idx) => (
          <div key={idx} className="gallery-image-block">
            <img src={img.src} alt={img.name} />
            <div>{img.name}</div>
            <div>{img.details}</div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default GallerySectionPage;
