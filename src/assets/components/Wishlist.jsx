import React, { useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaShoppingCart, FaHeartBroken } from "react-icons/fa";
import bag1 from "../images/bag1.webp";

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist, addToCart } = useCart();
    const navigate = useNavigate();
    const API_BASE_URL = "http://localhost:5001";

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleMoveToCart = (item) => {
        addToCart(item, 1);
        removeFromWishlist(item._id || item.id);
    };

    if (wishlistItems.length === 0) {
        return (
            <div className="container py-5 text-center min-vh-100 d-flex flex-column justify-content-center align-items-center">
                <FaHeartBroken size={60} color="#e85d75" className="mb-4 opacity-75" />
                <h2 className="font-playfair font-weight-bold mb-3">Your Wishlist is Empty</h2>
                <p className="text-muted mb-4 font-poppins">Looks like you haven't added any bags to your wishlist yet.</p>
                <button
                    className="btn px-4 py-3 rounded-pill text-uppercase fw-bold text-white shadow-sm"
                    style={{ background: '#222', letterSpacing: '1px', transition: 'all 0.3s' }}
                    onMouseOver={(e) => { e.currentTarget.style.background = '#e85d75'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                    onMouseOut={(e) => { e.currentTarget.style.background = '#222'; e.currentTarget.style.transform = 'translateY(0)' }}
                    onClick={() => navigate("/shop")}
                >
                    Explore Our Collection
                </button>
            </div>
        );
    }

    return (
        <div className="container py-5 min-vh-100">
            <h2 className="mb-4 fw-bold font-playfair" style={{ color: '#8c3b4d' }}>My Wishlist</h2>
            <div className="row g-4">
                <div className="col-lg-8 mx-auto">
                    {wishlistItems.map((item) => {
                        const itemId = item._id || item.id;

                        // Image source robust handling
                        let imgSrc = bag1;
                        if (item.images && item.images.length > 0) {
                            imgSrc = item.images[0];
                        } else if (item.img) {
                            imgSrc = item.img;
                        } else if (item.image) {
                            imgSrc = item.image;
                        }

                        if (typeof imgSrc === 'string' && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('data:')) {
                            imgSrc = `${API_BASE_URL}/uploads/${imgSrc}`;
                        }

                        return (
                            <div key={itemId} className="card p-3 mb-3 border-0 shadow-sm rounded-4" style={{ transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <div className="d-flex align-items-center flex-wrap flex-md-nowrap">
                                    <div style={{ cursor: 'pointer' }} onClick={() => navigate(`/product/${itemId}`, { state: { product: item } })}>
                                        <img
                                            src={imgSrc}
                                            alt={item.name}
                                            style={{ width: '120px', borderRadius: '12px', height: '120px', objectFit: 'contain', backgroundColor: '#f8f9fa', padding: '10px' }}
                                            onError={(e) => { e.target.src = bag1; }}
                                        />
                                    </div>
                                    <div className="ms-md-4 mt-3 mt-md-0 flex-grow-1 w-100" style={{ cursor: 'pointer' }} onClick={() => navigate(`/product/${itemId}`, { state: { product: item } })}>
                                        <h5 className="fw-bold font-playfair mb-1">{item.name}</h5>
                                        <p className="text-muted small mb-2">{item.category || "Premium Bag"}</p>
                                        <span className="fw-bold fs-5" style={{ color: '#e85d75' }}>${Number(item.price).toFixed(2)}</span>
                                    </div>
                                    <div className="d-flex gap-2 ms-auto mt-3 mt-md-0 w-100 w-md-auto align-items-center justify-content-end">
                                        <button
                                            className="btn btn-dark fw-bold rounded-pill px-4 text-nowrap d-flex align-items-center gap-2"
                                            style={{ transition: 'background 0.3s' }}
                                            onMouseOver={(e) => e.currentTarget.style.background = '#e85d75'}
                                            onMouseOut={(e) => e.currentTarget.style.background = '#212529'}
                                            onClick={(e) => { e.stopPropagation(); handleMoveToCart(item); }}
                                        >
                                            <FaShoppingCart /> <span className="d-none d-sm-inline">Move to Cart</span>
                                        </button>
                                        <button
                                            className="btn text-danger bg-light rounded-circle p-2 shadow-sm d-flex align-items-center justify-content-center"
                                            style={{ width: '42px', height: '42px', transition: 'all 0.3s' }}
                                            onMouseOver={(e) => { e.currentTarget.classList.replace('text-danger', 'text-white'); e.currentTarget.classList.replace('bg-light', 'bg-danger'); }}
                                            onMouseOut={(e) => { e.currentTarget.classList.replace('text-white', 'text-danger'); e.currentTarget.classList.replace('bg-danger', 'bg-light'); }}
                                            onClick={(e) => { e.stopPropagation(); removeFromWishlist(itemId); }}
                                            title="Remove from wishlist"
                                        >
                                            <FaTrash size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
