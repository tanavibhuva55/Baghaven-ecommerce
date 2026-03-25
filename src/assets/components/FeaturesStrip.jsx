import React from "react";
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset } from "react-icons/fa";

function FeaturesStrip() {
    const features = [
        {
            icon: <FaTruck />,
            title: "Free Shipping",
            desc: "On orders over $99"
        },
        {
            icon: <FaShieldAlt />,
            title: "Secure Payment",
            desc: "100% secure payment"
        },
        {
            icon: <FaUndo />,
            title: "Easy Returns",
            desc: "30 day return policy"
        },
        {
            icon: <FaHeadset />,
            title: "24/7 Support",
            desc: "Dedicated support team"
        }
    ];

    return (
        <section className="features-strip-section">
            <div className="features-container">
                {features.map((feature, index) => (
                    <div key={index} className="feature-card">
                        <div className="feature-icon-wrapper">
                            {feature.icon}
                        </div>
                        <div className="feature-info">
                            <h4>{feature.title}</h4>
                            <p>{feature.desc}</p>
                        </div>
                        {index < features.length - 1 && <div className="vertical-divider"></div>}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FeaturesStrip;
