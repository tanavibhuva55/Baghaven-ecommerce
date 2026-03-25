import React, { useState, useEffect } from "react";
import banner9 from "../images/banner9.jpg";
import banner1 from "../images/banner1.jpg";
import banner from "../images/banner.jpg";

const slides = [
  {
    id: 1,
    image: banner9,
    titleTop: "The Perfect Bag",
    titleBottom: "for Every Occasion",
    description: "Discover our exclusive collection of stylish handbags, totes, and more.",
    buttonText: "Shop Now"
  },
  {
    id: 2,
    image: banner1,
    titleTop: "Elevate Your Style",
    titleBottom: "with Luxury",
    description: "Premium leather bags designed for the modern fashionista.",
    buttonText: "Explore Collection"
  },
  {
    id: 3,
    image: banner,
    titleTop: "Timeless Elegance,",
    titleBottom: "Modern Design",
    description: "Find your perfect match from our latest seasonal arrivals.",
    buttonText: "View New Arrivals"
  }
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === currentSlide ? "active" : ""}`}
        >
          {/* Background Image Wrapper for Zoom Animation */}
          <div className="banner-img-wrapper">
            <img src={slide.image} alt={slide.titleTop} className="banner-img" />
          </div>

          {/* Overlay Content */}
          <div className="hero-content">
            <h1>
              <span className="title-top">{slide.titleTop}</span>
              <span className="title-bottom">{slide.titleBottom}</span>
            </h1>
            <p>{slide.description}</p>
            <div className="btn-wrapper">
              <button className="hero-btn">{slide.buttonText}</button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Hero;
