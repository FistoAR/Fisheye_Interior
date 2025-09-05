import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Parallax } from "swiper/modules";

import ConstIm from '../Asset/construction.webp'
import CommIm from '../Asset/commercial.webp'
import HomeIm from "../Asset/house.webp"
import KitIm from '../Asset/kitchan.webp'
import BathIm from '../Asset/banner1.webp'

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Const.css";

const Const = () => {
  return (
    <section className="hero-slider hero-style">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, Parallax]}
        loop={true}
        speed={1000}
        parallax={true}
        autoplay={{
          delay: 6500,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{
          el: ".swiper-pagination",
          clickable: true,
        }}
        className="swiper-container"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="slide-inner slide-bg-image"
            style={{
              backgroundImage:`url(${ConstIm})`,
            }}
          >
            <div className="slide-overlay"></div>
            <div className="container">
              <div data-swiper-parallax="300" className="slide-title">
                <h2>CONSTRUCTION</h2>
              </div>
              <div data-swiper-parallax="400" className="slide-text">
                <p>Innovative construction solutions for modern living
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="slide-inner slide-bg-image"
            style={{
              backgroundImage:
               `url(${CommIm})`,
            }}
          >
            <div className="slide-overlay"></div>
            <div className="container">
              <div data-swiper-parallax="300" className="slide-title">
                <h2>COMMERCIAL</h2>
              </div>
              <div data-swiper-parallax="400" className="slide-text">
                <p>
                  Designs that drive business success and productivity
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="slide-inner slide-bg-image"
            style={{
              backgroundImage:
                `url(${HomeIm})`,
            }}
          >
            <div className="slide-overlay"></div>
            <div className="container">
              <div data-swiper-parallax="300" className="slide-title">
                <h2>CRAFTING HOME</h2>
              </div>
              <div data-swiper-parallax="400" className="slide-text">
                <p>
                 Creating comfortable and stylish residential spaces.
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

            {/* Slide 4*/}
        <SwiperSlide>
          <div
            className="slide-inner slide-bg-image"
            style={{
              backgroundImage:
                `url(${KitIm})`,
            }}
          >
            <div className="slide-overlay"></div>
            <div className="container">
              <div data-swiper-parallax="300" className="slide-title">
                <h2>KITCHEN</h2>
              </div>
              <div data-swiper-parallax="400" className="slide-text">
                <p>
                 Find the perfect office furniture to make your workspace comfortable and productive.
                </p>
              </div>
              
            </div>
          </div>
        </SwiperSlide>


            {/* Slide 5 */}
        <SwiperSlide>
          <div
            className="slide-inner slide-bg-image"
            style={{
              backgroundImage:
                `url(${BathIm})`,
            }}
          >
            <div className="slide-overlay"></div>
            <div className="container">
              <div data-swiper-parallax="300" className="slide-title">
                <h2>BATHROOM</h2>
              </div>
              <div data-swiper-parallax="400" className="slide-text">
                <p>
                  Timeless designs for modern lifestyles
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Swiper Controls */}
        <div className="swiper-pagination"></div>
        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>
      </Swiper>
    </section>
  );
};

export default Const;
