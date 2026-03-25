import React, { useEffect, useRef } from "react";

// Assuming these images exist based on previous code
import banner from "../images/banner.jpg";
import bag1 from "../images/62.jpeg";
import bag2 from "../images/70.jpeg";
import bag3 from "../images/63.jpeg";
import bag4 from "../images/51.jpeg";

const About = () => {
  // Intersection Observer for scroll animations
  const observerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.15 });

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="about-page-container">
      {/* ===== HERO SECTION ===== */}
      <section className="about-hero-section">
        <div className="about-hero-image-wrapper">
          <img src={banner} alt="Fashion Model with BagHaven Bag" className="about-hero-image" />
          <div className="about-hero-overlay"></div>
        </div>

        <div className="about-hero-text-content">
          <div className="text-content-inner animate-on-scroll slide-up">
            <span className="about-eyebrow">Discover Our Heritage</span>
            <h1 className="about-main-title">About BagHaven</h1>
            <p className="about-subtitle">
              Your Ultimate Destination for Luxury Women's Bags
            </p>
            <div className="wavy-line-about"></div>
          </div>
        </div>
      </section>

      {/* ===== STORY & VALUES SECTION ===== */}
      <section className="about-story-section">
        <div className="story-container">
          <div className="story-text-column animate-on-scroll fade-in-left">
            <span className="section-label">Our Story</span>
            <h2 className="story-heading">Crafting Elegance for the <br />Modern Woman</h2>
            <p className="story-paragraph">
              At BagHaven, we are passionate about bringing you the latest in stylish and high-quality bags. Founded with a vision to redefine everyday luxury, our curated selection elegantly blends timeless fashion and practical functionality.
            </p>
            <p className="story-paragraph">
              Every piece in our collection is carefully selected to empower women, ensuring you step out with confidence, sophistication, and a touch of glamour every single day.
            </p>
          </div>

          <div className="story-values-column animate-on-scroll fade-in-right">
            <div className="value-card">
              <div className="value-icon">✨</div>
              <div className="value-content">
                <h3>Quality & Style</h3>
                <p>Premium materials crafted into trendy, enduring designs.</p>
              </div>
            </div>
            <div className="value-card">
              <div className="value-icon">💎</div>
              <div className="value-content">
                <h3>Accessible Luxury</h3>
                <p>Exceptional value and sophistication without compromise.</p>
              </div>
            </div>
            <div className="value-card">
              <div className="value-icon">🤍</div>
              <div className="value-content">
                <h3>Exceptional Service</h3>
                <p>Dedicated support to make your shopping experience flawless.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SIGNATURE COLLECTIONS ===== */}
      <section className="about-collections-section">
        <div className="collections-header animate-on-scroll slide-up">
          <span className="section-label dark">The Selection</span>
          <h2>Our Signature Collections</h2>
          <p>Explore our beautiful range of elegantly crafted bags</p>
        </div>

        <div className="about-collection-grid">
          {[
            { img: bag1, title: "Handbags", delay: "0.1s" },
            { img: bag2, title: "Totes", delay: "0.2s" },
            { img: bag3, title: "Crossbody", delay: "0.3s" },
            { img: bag4, title: "Wallets & Clutches", delay: "0.4s" }
          ].map((item, index) => (
            <div
              key={index}
              className="about-collection-card animate-on-scroll scale-in"
              style={{ transitionDelay: item.delay }}
            >
              <div className="card-img-wrapper">
                <img src={item.img} alt={item.title} />
                <div className="card-hover-overlay">
                  <button className="view-collection-btn">Explore</button>
                </div>
              </div>
              <div className="card-info">
                <h4>{item.title}</h4>
                <span className="card-link">Discover Collection &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROMISE BANNER ===== */}
      <section className="about-promise-banner animate-on-scroll fade-in">
        <div className="promise-content">
          <h2>"Style, Quality, and Elegance"</h2>
          <p>— The BagHaven Promise</p>
        </div>
      </section>

      {/* ===== FEATURES FOOTER BAR ===== */}
      <section className="about-features-bar">
        <div className="feature-item animate-on-scroll slide-up" style={{ transitionDelay: "0.1s" }}>
          <span className="feature-icon">🚚</span>
          <span className="feature-text">Free Shipping Worldwide</span>
        </div>
        <div className="feature-divider"></div>
        <div className="feature-item animate-on-scroll slide-up" style={{ transitionDelay: "0.2s" }}>
          <span className="feature-icon">🔒</span>
          <span className="feature-text">100% Secure Payment</span>
        </div>
        <div className="feature-divider"></div>
        <div className="feature-item animate-on-scroll slide-up" style={{ transitionDelay: "0.3s" }}>
          <span className="feature-icon">⭐</span>
          <span className="feature-text">Customer Favorites</span>
        </div>
      </section>

    </div>
  );
};

export default About;
