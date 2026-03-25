import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { FaTrash, FaPlus, FaMinus, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex, FaShieldAlt } from "react-icons/fa";
import bag1 from "../images/bag1.webp";

const Cart = () => {
    const { cartItems, setCartItems, removeItem, updateQuantity } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = "http://localhost:5001";
    const userId = localStorage.getItem("userId") || "user123";

    const fetchUserCart = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_BASE_URL}/get-cart/${userId}`);
            if (response.data?.success) {
                setCartItems(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching cart:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserCart();
    }, []);

    const handleQtyChange = async (item, delta) => {
        const cartItemId = String(item._id || item.id);
        const currentQty = Number(item.quantity || 1);
        const newQty = currentQty + delta;

        if (newQty < 1) return;

        // 1. Optimistic Update (Immediate UI Change)
        updateQuantity(cartItemId, newQty);

        try {
            // 2. Backend Sync
            await axios.post(`${API_BASE_URL}/update-cart-quantity/${cartItemId}`, {
                quantity: newQty,
                userId: userId
            });
        } catch (error) {
            console.error("Sync failed. Serving offline mode:", error);
            // Removed rollback 'updateQuantity(cartItemId, currentQty)' to support offline use
        }
    };

    // Subtotal Calculation
    const subtotal = cartItems.reduce((acc, item) => {
        const product = item.productId || item;
        return acc + (Number(product.price || 0) * Number(item.quantity || 0));
    }, 0);

    const tax = subtotal * 0.08; // Assuming 8% tax
    const shipping = subtotal > 0 ? 0 : 0; // Free shipping
    const total = subtotal + tax + shipping;

    if (loading) return <div className="text-center py-5">Loading Cart...</div>;

    return (
        <div className="container py-5">
            <h2 className="mb-4 fw-bold">Shopping Bag</h2>
            <div className="row g-4">
                <div className="col-lg-8">
                    {cartItems.map((item) => {
                        const product = item.productId || item;
                        const itemId = item._id || item.id;
                        
                        // Image source robust handling
                        let imgSrc = bag1;
                        if (product.images && product.images.length > 0) {
                            imgSrc = product.images[0];
                        } else if (product.img) {
                            imgSrc = product.img;
                        } else if (product.image) {
                            imgSrc = product.image;
                        }

                        if (typeof imgSrc === 'string' && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('data:')) {
                            imgSrc = `${API_BASE_URL}/uploads/${imgSrc}`;
                        }

                        return (
                            <div key={itemId} className="card p-3 mb-3 border-0 shadow-sm rounded-4">
                                <div className="d-flex align-items-center">
                                    <img 
                                        src={imgSrc} 
                                        alt={product.name} 
                                        style={{ width: '100px', borderRadius: '12px', height: '100px', objectFit: 'cover' }} 
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/100"; }}
                                    />
                                    <div className="ms-4 flex-grow-1">
                                        <h5 className="fw-bold">{product.name}</h5>
                                        <div className="d-flex align-items-center mt-3">
                                            <div className="bg-light rounded-pill px-3 py-1 d-flex align-items-center gap-3">
                                                <button onClick={() => handleQtyChange(item, -1)} className="btn btn-sm p-0 border-0"><FaMinus size={12} /></button>
                                                <span className="fw-bold">{item.quantity}</span>
                                                <button onClick={() => handleQtyChange(item, 1)} className="btn btn-sm p-0 border-0"><FaPlus size={12} /></button>
                                            </div>
                                            <span className="ms-auto fw-bold text-pink">${(Number(product.price || 0) * Number(item.quantity || 0)).toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => removeItem(itemId)} className="btn text-danger ms-3"><FaTrash /></button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="col-lg-4">
                    <div className="card p-4 border-0 shadow-lg rounded-4 bg-white sticky-top" style={{ top: '100px' }}>
                        <h4 className="fw-bold mb-4 font-playfair" style={{ color: '#8c3b4d' }}>Order Summary</h4>
                        
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span className="font-poppins">Subtotal ({cartItems.length} items)</span>
                            <span className="fw-medium text-dark">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span className="font-poppins">Estimated Shipping</span>
                            <span className="fw-medium text-success">Free</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span className="font-poppins">Estimated Tax (8%)</span>
                            <span className="fw-medium text-dark">${tax.toFixed(2)}</span>
                        </div>
                        
                        <hr className="my-4 text-muted" style={{ opacity: '0.15' }} />
                        
                        <div className="d-flex justify-content-between mb-4">
                            <span className="fw-bold fs-5 font-poppins text-dark">Total</span>
                            <b className="fs-4" style={{ color: '#e85d75' }}>${total.toFixed(2)}</b>
                        </div>

                        <div className="input-group mb-4 shadow-sm rounded-pill overflow-hidden">
                            <input type="text" className="form-control border-0 px-4 py-3 bg-light" placeholder="Promo Code" style={{ fontSize: '0.9rem' }} />
                            <button className="btn btn-dark px-4 fw-bold" type="button" style={{ transition: 'background 0.3s' }}>Apply</button>
                        </div>
                        
                        <button 
                            className="btn w-100 py-3 fw-bold rounded-pill text-uppercase mt-2 text-white" 
                            style={{ background: '#222', letterSpacing: '1px', transition: 'all 0.3s', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
                            onMouseOver={(e) => { e.currentTarget.style.background = '#e85d75'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                            onMouseOut={(e) => { e.currentTarget.style.background = '#222'; e.currentTarget.style.transform = 'translateY(0)' }}
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed to Checkout
                        </button>

                        <div className="text-center mt-4 pt-3 border-top" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                            <p className="text-muted small mb-3 d-flex align-items-center justify-content-center gap-2">
                                <FaShieldAlt className="text-success" /> Secure Checkout Guaranteed
                            </p>
                            <div className="d-flex justify-content-center gap-3" style={{ color: '#aaa' }}>
                                <FaCcVisa size={30} />
                                <FaCcMastercard size={30} />
                                <FaCcPaypal size={30} />
                                <FaCcAmex size={30} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;