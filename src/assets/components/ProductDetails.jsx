import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";

// Fallback images
import bag1 from "../images/bag1.webp";
import bag2 from "../images/bag2.webp";
import bag3 from "../images/bag3.webp";

const ProductDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(location.state?.product || null);
    const [mainImage, setMainImage] = useState(null);
    const [loading, setLoading] = useState(!location.state?.product);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState(0);

    const API_BASE_URL = "http://localhost:5001";
    const colors = ["#7B1E27", "#8A5A44", "#4A3028", "#E05A32", "#A67B62", "#D47B82"];

    const fetchProductDetails = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/get-product/${id}`);
            const result = response.data;

            if (result && result.success && result.data) {
                const p = result.data;

                // Image Normalization Logic
                const finalImages = Array.isArray(p.images) && p.images.length > 0
                    ? p.images.map(img => img.startsWith('http') ? img : `${API_BASE_URL}/uploads/${img}`)
                    : [p.image ? `${API_BASE_URL}/uploads/${p.image}` : bag1, bag2, bag3];

                const normalized = {
                    ...p,
                    id: p._id,
                    price: Number(p.price),
                    images: finalImages
                };

                setProduct(normalized);
                setMainImage(finalImages[0]); // Set initial main image
            } else {
                setError("Product not found");
            }
        } catch (err) {
            console.error("Error fetching product:", err);
            setError("Failed to load product details");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        // Agar state se product mil gaya hai, toh mainImage set karo, nahi toh fetch karo
        if (location.state?.product) {
            setMainImage(location.state.product.images?.[0] || bag1);
        } else {
            fetchProductDetails();
        }
    }, [id]);

    const handleClose = () => navigate(-1);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart({ ...product }, quantity);
        navigate("/cart");
    };

    if (loading) return <div className="product-details-page-overlay"><div className="text-center py-5">Loading...</div></div>;
    if (error) return <div className="product-details-page-overlay"><div className="text-center py-5">{error}</div></div>;
    if (!product) return null;

    const displayImages = (product.images || []).slice(0, 3);

    return (
        <div className="product-details-page-overlay">
            <div className="product-details-modal-container slide-up-animation">
                <button className="product-details-close-btn" onClick={handleClose}>&times;</button>

                <div className="product-details-modal-content">
                    {/* Left Side - Image Gallery */}
                    <div className="product-details-gallery-section">
                        <div className="product-details-thumbnails">
                            {displayImages.map((img, index) => (
                                <div
                                    key={index}
                                    className={`thumbnail-wrapper ${mainImage === img ? 'active' : ''}`}
                                    onClick={() => setMainImage(img)}
                                >
                                    <img src={img} alt={`Thumbnail ${index + 1}`} onError={(e) => e.target.src = bag1} />
                                </div>
                            ))}
                        </div>
                        <div className="product-details-main-image-container">
                            <img src={mainImage} alt={product.name} className="product-details-main-image fade-in-animation" onError={(e) => e.target.src = bag1} />
                        </div>
                    </div>

                    {/* Right Side - Product Details */}
                    <div className="product-details-details-section">
                        <h1 className="product-details-product-title">{product.name}</h1>

                        <div className="product-details-rating-reviews">
                            <div className="product-details-stars">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`star ${i < (product.rating || 5) ? "filled" : ""}`}>★</span>
                                ))}
                            </div>
                            <span className="product-details-reviews-text">({product.reviews || 50} Customer Review)</span>
                        </div>

                        <p className="product-details-description">
                            {product.description || "No description available for this premium product."}
                        </p>

                        <div className="product-details-price-area">
                            <span className="product-details-current-price">${(product.price || 0).toFixed(2)}</span>
                            {product.oldPrice && (
                                <span className="product-details-old-price">${Number(product.oldPrice).toFixed(2)}</span>
                            )}
                        </div>

                        <div className="product-details-selectors-row">
                            <div className="product-details-quantity-selector">
                                <span className="selector-label">Quantity</span>
                                <div className="quantity-control">
                                    <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>-</button>
                                    <span className="quantity-value">{quantity < 10 ? `0${quantity}` : quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                                </div>
                            </div>

                            <div className="product-details-color-selector">
                                <span className="selector-label">Color</span>
                                <div className="color-options">
                                    {colors.map((color, index) => (
                                        <button
                                            key={index}
                                            className={`color-circle ${selectedColor === index ? 'active' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setSelectedColor(index)}
                                            aria-label={`Select color ${color}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="product-details-action-buttons">
                            <button className="product-details-btn buy-now-btn">Buy Now</button>
                            <button className="product-details-btn add-product-details-btn" onClick={handleAddToCart}>Add To Cart</button>
                        </div>

                        <div className="product-details-meta-info">
                            <div className="meta-item">
                                <span className="meta-label">SKU:</span>
                                <span className="meta-value">{product.sku || "N/A"}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Brand:</span>
                                <span className="meta-value">{product.brand || "BagHaven"}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Category:</span>
                                <span className="meta-value">{product.category || "General"}</span>
                            </div>
                        </div>

                        <div className="product-details-safe-checkout">
                            <p>Guaranteed Safe Checkout</p>
                            <div className="payment-icons">
                                <div className="pay-icon visa">VISA</div>
                                <div className="pay-icon amex">AMEX</div>
                                <div className="pay-icon discover">DISCOVER</div>
                                <div className="pay-icon mastercard">💳</div>
                                <div className="pay-icon stripe">stripe</div>
                                <div className="pay-icon paypal">PayPal</div>
                                <div className="pay-icon applepay">Pay</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;