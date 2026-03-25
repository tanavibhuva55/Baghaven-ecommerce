import React, { useState, useEffect } from "react";

const testimonialsData = [
    {
        id: 1,
        name: "Patricsia Petersen",
        rating: 5,
        content: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
    },
    {
        id: 2,
        name: "Elena Rodriguez",
        rating: 5,
        content: "I am absolutely in love with the quality and design. The attention to detail is remarkable, and the customer service was fantastic throughout the entire process. Highly recommend BagHaven to everyone!",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    },
    {
        id: 3,
        name: "Sophia Martinez",
        rating: 5,
        content: "A wonderful experience from start to finish. The product arrived earlier than expected and was packaged beautifully. The quality of the materials used is evident from the first touch.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
    }
];

const TestimonialSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % testimonialsData.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="testimonial-slider-sec">
            {/* Decorative floral corners (SVG placeholders mimicking branches) */}
            <div className="floral-bg top-left"></div>
            <div className="floral-bg bottom-right"></div>

            <div className="ts-container">
                <div className="ts-container-inner">
                    {testimonialsData.map((testi, index) => (
                        <div
                            key={testi.id}
                            className={`ts-slide ${index === activeIndex ? 'active' : ''}`}
                        >
                            <div className="ts-card">
                                <div className="ts-profile-wrapper">
                                    <img src={testi.image} alt={testi.name} />
                                </div>
                                <h3 className="ts-name">{testi.name}</h3>
                                <div className="ts-stars">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={i < testi.rating ? "star filled" : "star"}>★</span>
                                    ))}
                                </div>
                                <p className="ts-content">{testi.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="ts-dots">
                    {testimonialsData.map((_, index) => (
                        <span
                            key={index}
                            className={`ts-dot ${index === activeIndex ? 'active' : ''}`}
                            onClick={() => setActiveIndex(index)}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSlider;
