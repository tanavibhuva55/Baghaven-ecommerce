import React, { useRef } from "react";
import bag1 from "../images/bag1.webp";
import bag2 from "../images/bag2.webp";
import bag3 from "../images/bag3.webp";
import bag4 from "../images/bag4.webp";
import bag6 from "../images/bag6.webp";

// Mocking categories for the circular slider
const circularCategories = [
    { id: 1, name: "Handbags", image: bag1 },
    { id: 2, name: "Totes", image: bag2 },
    { id: 3, name: "Clutches", image: bag3 },
    { id: 4, name: "Crossbody", image: bag4 },
    { id: 5, name: "Backpacks", image: bag6 },
    { id: 6, name: "Wallets", image: bag1 },
    { id: 7, name: "Satchels", image: bag2 },
];

const ArrowLeft = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);

const ArrowRight = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

const Testimonials = () => {
    const sliderRef = useRef(null);

    const scrollLeft = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <section className="circular-slider-section">
            <div className="bg-splash top-right"></div>
            <div className="bg-splash bottom-left"></div>

            <button className="slider-arrow left-arrow" onClick={scrollLeft} aria-label="Previous">
                <ArrowLeft />
            </button>

            <div className="circular-slider-container" ref={sliderRef}>
                <div className="circular-slider-track">
                    {circularCategories.map((cat) => (
                        <div key={cat.id} className="circular-slide-item">
                            <div className="circular-img-wrapper">
                                <img src={cat.image} alt={cat.name} />
                            </div>
                            <h3 className="circular-cat-name">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>

            <button className="slider-arrow right-arrow" onClick={scrollRight} aria-label="Next">
                <ArrowRight />
            </button>
        </section>
    );
};

export default Testimonials;
