import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaHeart, FaShareAlt, FaSearchPlus, FaRegHeart } from "react-icons/fa";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    
    const API_BASE_URL = "http://localhost:5001";

    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/products`);
            const result = response.data;
            if (result && result.success && Array.isArray(result.data)) {
                setProducts(result.data);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            // toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        // Since the backend might have different structure, we normalize it for navigation
        const normalizedProduct = {
            id: product._id,
            name: product.name,
            price: Number(product.price),
            category: product.category,
            images: product.images && product.images.length > 0 
                ? product.images.map(img => `${API_BASE_URL}/uploads/${img}`) 
                : [product.image ? `${API_BASE_URL}/uploads/${product.image}` : "https://via.placeholder.com/300"],
            rating: product.rating || 5
        };
        navigate(`/product/${product._id}`, { state: { product: normalizedProduct } });
    };

    const handleWishlist = (name) => {
        toast.success(`Added ${name} to wishlist!`);
    };

    if (loading) {
        return <div className="text-center py-5">Loading Products...</div>;
    }

    if (products.length === 0) {
        return null; // Or show a default message
    }

    return (
        <section className="featured-container" style={{ marginTop: '50px' }}>
            <div className="featured-header-new">
                <h2 className="title-organic">
                    <span className="light-font">Explore</span> Our Collection
                </h2>
                <div className="wavy-line"></div>
            </div>

            <div className="products-grid-new">
                {products.map((product) => (
                    <div className="product-card-new" key={product._id}>
                        <div className="card-image-area">
                            <img 
                                src={product.images && product.images[0] ? `${API_BASE_URL}/uploads/${product.images[0]}` : "https://via.placeholder.com/300"} 
                                alt={product.name} 
                                onError={(e) => { e.target.src = "https://via.placeholder.com/300"; }}
                            />
                            <div className="hover-actions-new">
                                <button className="action-circle" title="Add to Wishlist" onClick={() => handleWishlist(product.name)}>
                                    <FaRegHeart />
                                </button>
                                <button className="action-circle" title="Share">
                                    <FaShareAlt />
                                </button>
                                <button className="action-circle" title="Quick View">
                                    <FaSearchPlus />
                                </button>
                            </div>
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
                                    <span key={i} className={`star ${i < (product.rating || 5) ? "filled" : ""}`}>★</span>
                                ))}
                            </div>
                            <h3 className="product-node-name">{product.name}</h3>
                            <div className="price-tag-new">
                                <span className="current-price">${Number(product.price).toFixed(2)}</span>
                                {product.oldPrice && <span className="old-price-new">${Number(product.oldPrice).toFixed(2)}</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AllProducts;
