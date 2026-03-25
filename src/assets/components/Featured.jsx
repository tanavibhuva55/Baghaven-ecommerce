import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { FaHeart, FaShareAlt, FaSearchPlus, FaShoppingCart, FaRegHeart } from "react-icons/fa";

// Importing images from assets
import bag1 from "../images/bag1.webp";
import bag2 from "../images/bag2.webp";
import bag3 from "../images/bag3.webp";
import bag4 from "../images/bag4.webp";
import bag5 from "../images/bag5.webp";
import bag6 from "../images/bag6.webp";
import bag7 from "../images/bag7.webp";
import bag9 from "../images/bag9.webp";




const Featured = () => {
    const navigate = useNavigate();
    const { addToCart, addToWishlist } = useCart();
    const [activeTab, setActiveTab] = useState("all");

    const categories = [
        { id: "all", label: "all bags" },
        { id: "totes", label: "totes" },
        { id: "crossbody", label: "crossbody" },
        { id: "clutches", label: "clutches" },
        { id: "satchels", label: "satchels" }
    ];

    const products = [
        {
            id: 1,
            category: "totes",
            name: "Premium Leather Tote",
            price: 150.0,
            oldPrice: 180.0,
            image: bag1,
            rating: 4
        },
        {
            id: 2,
            category: "crossbody",
            name: "Designer Crossbody",
            price: 120.0,
            oldPrice: 150.0,
            image: bag2,
            rating: 5
        },
        {
            id: 3,
            category: "clutches",
            name: "Evening Silk Clutch",
            price: 90.0,
            oldPrice: 110.0,
            image: bag3,
            rating: 3
        },
        {
            id: 4,
            category: "satchels",
            name: "Modern Satchel Bag",
            price: 170.0,
            oldPrice: 200.0,
            image: bag4,
            rating: 5
        }
    ];

    const filteredProducts = activeTab === "all"
        ? products
        : products.filter(p => p.category === activeTab);

    const handleAddToCart = (product) => {
        // If product has _id, it's from backend
        if (product._id || product.id > 1000) { 
            const API_BASE_URL = "http://localhost:5001";
            const normalizedProduct = {
                ...product,
                id: product._id || product.id,
                price: Number(product.price),
                images: Array.isArray(product.images) && product.images.length > 0
                    ? product.images.map(img => img.startsWith('http') ? img : `${API_BASE_URL}/uploads/${img}`)
                    : [product.image ? (typeof product.image === 'string' && !product.image.startsWith('data') ? `${API_BASE_URL}/uploads/${product.image}` : product.image) : bag1, bag2, bag3]
            };
            navigate(`/product/${normalizedProduct.id}`, { state: { product: normalizedProduct } });
        } else {
            // Static product
            navigate(`/product/${product.id}`, { state: { product } });
        }
    };

    const handleWishlist = (product) => {
        addToWishlist(product);
        toast.success(`Added ${product.name} to wishlist!`);
    };

    const handleShare = (product) => {
        if (navigator.share) {
            navigator.share({
                title: product.name,
                text: `Check out this ${product.name} on BagHaven!`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            toast.info(`Share link for ${product.name} copied to clipboard!`);
        }
    };

    const handleZoom = (product) => {
        toast.info(`Opening quick view for ${product.name}`);
    };

    return (
        <section className="featured-container">
            <div className="featured-header-new">
                {/* <div className="header-accent-img">
                    <img src={bag1} alt="accent" />
                </div> */}
                <h2 className="title-organic">
                    <span className="light-font">Luxury</span> featured products
                </h2>
                <div className="wavy-line"></div>
            </div>

            <div className="filter-tabs">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`tab-btn ${activeTab === cat.id ? "active" : ""}`}
                        onClick={() => setActiveTab(cat.id)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <div className="products-carousel">
                <button className="nav-arrow prev">‹</button>

                <div className="products-grid-new">
                    {filteredProducts.map((product) => (
                        <div className="product-card-new" key={product.id}>
                            <div className="card-image-area">
                                <img src={product.image} alt={product.name} />
                                <div className="hover-actions-new">
                                    <button className="action-circle" title="Add to Wishlist" onClick={(e) => { e.stopPropagation(); handleWishlist(product); }}>
                                        <FaRegHeart />
                                    </button>
                                    <button className="action-circle" title="Share" onClick={(e) => { e.stopPropagation(); handleShare(product); }}>
                                        <FaShareAlt />
                                    </button>
                                    <button className="action-circle" title="Quick View" onClick={(e) => { e.stopPropagation(); handleZoom(product); }}>
                                        <FaSearchPlus />
                                    </button>
                                    {/* <button className="action-circle add-cart-btn-icon" title="Add to Cart" onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}>
                                        <FaShoppingCart />
                                    </button> */}
                                </div>
                                {/* <button className="add-to-cart-floating">
                                    ADD TO CART
                                </button> */}


                                <button
                                    className="add-to-cart-floating"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    ADD TO CART
                                </button>
                            </div>

                            <div className="card-info-new">
                                <div className="stars-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={`star ${i < product.rating ? "filled" : ""}`}>★</span>
                                    ))}
                                </div>
                                <h3 className="product-node-name">{product.name}</h3>
                                <div className="price-tag-new">
                                    <span className="current-price">${product.price.toFixed(2)}</span>
                                    <span className="old-price-new">${product.oldPrice.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="nav-arrow next">›</button>
            </div>
        </section>
    );
};

export default Featured;
