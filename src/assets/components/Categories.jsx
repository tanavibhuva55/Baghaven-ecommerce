import React from "react";
import { useNavigate } from "react-router-dom";
import bag1 from "../images/bag1.webp";
import bag2 from "../images/bag2.webp";
import bag3 from "../images/bag3.webp";
import bag4 from "../images/bag4.webp";
import bag6 from "../images/bag6.webp";
// import bag7 from "../images/bag7.webp";

function Categories() {
    const navigate = useNavigate();
    const categoryData = [
        { id: 1, name: "Handbags", img: bag1, active: true },
        { id: 2, name: "Totes", img: bag2, active: false },
        { id: 3, name: "Clutches", img: bag3, active: false },
        { id: 4, name: "Crossbody", img: bag4, active: false },
        { id: 5, name: "Backpacks", img: bag6, active: false },
        // { id: 6, name: "Wallets", img: bag7, active: false },
    ];

    const handleCategoryClick = (categoryName) => {
        navigate(`/shop?category=${encodeURIComponent(categoryName)}`);
    };

    return (
        <section className="categories-section">
            <div className="categories-header">
                <h2 className="section-title">POPULAR <span className="light-text">CATEGORY</span></h2>
                <button 
                    onClick={() => navigate('/shop')} 
                    className="view-all-link" 
                    style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', color: 'inherit', textDecoration: 'underline' }}
                >
                    View All Category &rarr;
                </button>
            </div>

            <div className="categories-grid">
                {categoryData.map((item) => (
                    <div 
                        key={item.id} 
                        className={`category-card ${item.active ? 'active' : ''}`}
                        onClick={() => handleCategoryClick(item.name)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="category-arch">
                            <div className="image-container">
                                <img src={item.img} alt={item.name} />
                            </div>
                        </div>
                        <div className="category-name">
                            {item.name}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Categories;
