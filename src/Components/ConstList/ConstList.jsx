import React from "react";
import "./ConstList.css";

const ConstList = () => {
  const services = [
    {
      id: "01",
      title: "Residential Construction",
      desc: "Build your dream home with our expert team, delivering top-notch residential construction services in Coimbatore, offering personalized and thoughtful designs that transform your vision into a captivating reality."
    },
    {
      id: "02",
      title: "Architectural Design",
      desc: "Unlock the full potential of your project with our expert architects in Coimbatore. From concept to reality, we create exceptional spaces that blend creativity and functionality seamlessly. Your vision, our expertise - a perfect combination."
    },
    {
      id: "03",
      title: "Commercial Construction",
      desc: "Elevate your business with functional and impressive commercial spaces, crafted by our experienced construction specialists, delivering innovative and functional designs for commercial spaces that leave a lasting impression."
    }
  ];

  return (
    <section className="const-list">
      <div className="list-container">
        {services.map((service, index) => (
          <div className="list-card" key={index} data-aos="fade-up">
            <span className="list-id">{service.id}</span>
            <div className="list-line"></div>
            <h4>{service.title}</h4>
            <p>{service.desc}</p>
            <a href="#1" className="list-arrow">→</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ConstList;
