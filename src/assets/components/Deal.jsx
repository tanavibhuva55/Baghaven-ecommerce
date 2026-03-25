import React from "react";
import bagImage from "../images/bag1.webp"; // Using bag1.webp as discussed

const Deal = () => {
  return (
    <section className="deal-section">
      <div className="deal-content">
        <p className="deal-subtitle">
          Premium <span>Collection</span>
        </p>
        <h1 className="deal-title">Luxury Handbags</h1>

        <div className="deal-offer-container">
          <div className="hot-badge">Hot</div>
          <span className="offer-text">Buy 1 Get 1 Free</span>
        </div>

        <p className="deal-description">
          Experience the pinnacle of craftsmanship with our latest collection of
          handcrafted leather bags. Designed for the modern woman who values
          elegance and functionality. Limited time offer available now.
        </p>

        <a href="#shop" className="shop-now-btn">
          Shop Now
        </a>
      </div>

      <div className="deal-product-area">
        <div className="product-image-container">
          <img
            src={bagImage}
            alt="Luxury Handbag"
            className="main-product-img"
          />

          {/* Hotspots */}
          <div className="hotspot hotspot-1">
            <div className="hotspot-dot"></div>
            <div className="hotspot-info">
              <h4>Premium Leather</h4>
              <p>Crafted from top-grain Italian leather for a soft, durable finish that ages beautifully.</p>
            </div>
          </div>

          <div className="hotspot hotspot-2">
            <div className="hotspot-dot"></div>
            <div className="hotspot-info">
              <h4>Gold Hardware</h4>
              <p>Hand-polished gold-tone finishes that add a touch of luxury to every detail.</p>
            </div>
          </div>

          <div className="hotspot hotspot-3">
            <div className="hotspot-dot"></div>
            <div className="hotspot-info">
              <h4>Ergonomic Design</h4>
              <p>Designed for comfort and space, featuring multiple compartments for all your essentials.</p>
            </div>
          </div>

          {/* Price Bubble */}
          <div className="price-bubble">
            <span>Only</span>
            <span>$149.00</span>
          </div>
        </div>
      </div>
    </section>

  );
};

export default Deal;
