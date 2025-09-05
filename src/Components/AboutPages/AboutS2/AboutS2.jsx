import React from 'react'
import './AboutS2.css'
import ABTarrow from '../AboutS3/Arrow.png';
import ABTinnovative from '../AboutS3/innovative 1.png';
import ABTprice from '../AboutS3/Price.png';
import ABTstandard from '../AboutS3/Standard.png';
import ABTstar from '../AboutS3/Star.png';
import ABTtime from '../AboutS3/Time.png';

const AboutS2 = () => {


const features = [
  { icon: ABTinnovative , label: "Innovative Design" },
  { icon: ABTarrow, label: "Perfect Planning" },
  { icon: ABTprice, label: "Reasonable Price" },
  { icon: ABTtime, label: "Timely Completion" },
  { icon: ABTstandard, label: "Standard Quality" },
  { icon: ABTstar, label: "Customer Satisfaction" },
];



  return (
    <div className='aboutS2-container'>
        <div className="aboutS2-head">
            <h4>Who We Are?</h4>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officiis eos facilis temporibus qui, soluta asperiores inventore quam commodi fugiat eligendi aspernatur est neque nisi, provident natus nobis consectetur illum! Aliquid.</p>
         <div className="aboutS3-features-row">
      {features.map((feat, idx) => (
        <div className="aboutS3-card" key={idx}>
          <img src={feat.icon} alt={feat.label} className="aboutS3-icon" />
          <div className="aboutS3-label">{feat.label}</div>
        </div>
      ))}
        </div>
    </div>
    </div>
  )
}

export default AboutS2