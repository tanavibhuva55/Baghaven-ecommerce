import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaLock, FaShieldAlt } from "react-icons/fa";
import axios from "axios";

const Checkout = () => {
    const { cartItems, cartTotal, setCartItems } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const tax = cartTotal * 0.08;
    const total = cartTotal + tax;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        const userId = localStorage.getItem("userId");
        if (!userId) {
            alert("Please login first to place an order.");
            navigate("/login");
            return;
        }

        setLoading(true);
        const userEmail = localStorage.getItem("userEmail") || e.target.elements[2].value;

        // Transform cartItems to backend expected format
        const items = cartItems.map(item => ({
            productId: item.productId?._id || item.productId?.id || item.productId || item._id || item.id,
            quantity: Number(item.quantity || 0)
        }));

        try {
            // Post order to backend
            const response = await axios.post("http://localhost:5001/place-order", {
                userId,
                items,
                totalAmount: total
            });
            
            // Send order confirmation email via backend (using old structure for the template)
            try {
                await axios.post("http://localhost:5001/send-order-email", {
                    email: userEmail,
                    order: {
                        id: response.data?.data?._id || `ORD${Math.floor(100000 + Math.random() * 900000)}`,
                        total,
                        items: cartItems.map(item => ({
                            name: (item.productId || item).name,
                            quantity: Number(item.quantity || 0),
                            price: Number((item.productId || item).price || 0)
                        }))
                    }
                });
                console.log("Order confirmation email sent ✅");
            } catch (err) {
                console.warn("Email send failed:", err.message);
            }

            setLoading(false);
            setCartItems([]); // Clear cart
            navigate("/order-success");
            
        } catch (error) {
            console.error("Error placing order:", error);
            alert("Failed to place order. Please try again.");
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center fade-in">
                <h2>Your cart is empty</h2>
                <button className="btn btn-dark mt-3" onClick={() => navigate("/shop")}>Return to Shop</button>
            </div>
        );
    }

    return (
        <div className="checkout-wrapper bg-light py-5">
            <div className="container">
                <div className="text-center mb-5 fade-in">
                    <h1 className="fw-bold font-playfair">Secure Checkout</h1>
                    <p className="text-muted"><FaLock className="me-2 text-success"/> Secure 256-bit SSL Encryption</p>
                </div>

                <div className="row g-4">
                    <div className="col-lg-7 slide-up">
                        <div className="checkout-form-container bg-white p-4 p-md-5 rounded-4 shadow-sm border-0">
                            <h4 className="fw-bold mb-4 font-poppins">Billing Details</h4>
                            <form onSubmit={handlePlaceOrder}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-control checkout-input" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-control checkout-input" required />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-control checkout-input" required />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Street Address</label>
                                        <input type="text" className="form-control checkout-input" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">City</label>
                                        <input type="text" className="form-control checkout-input" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Zip Code</label>
                                        <input type="text" className="form-control checkout-input" required />
                                    </div>
                                    
                                    <div className="col-12 mt-4">
                                        <h4 className="fw-bold mb-3 font-poppins">Payment Method</h4>
                                        <div className="payment-options">
                                            <div className="form-check payment-card border rounded p-3 mb-2 d-flex align-items-center">
                                                <input className="form-check-input ms-1 me-3" type="radio" name="paymentMethod" id="creditCard" defaultChecked />
                                                <label className="form-check-label flex-grow-1 fw-medium" htmlFor="creditCard">
                                                    Credit Card
                                                </label>
                                            </div>
                                            <div className="form-check payment-card border rounded p-3 mb-2 d-flex align-items-center">
                                                <input className="form-check-input ms-1 me-3" type="radio" name="paymentMethod" id="paypal" />
                                                <label className="form-check-label flex-grow-1 fw-medium" htmlFor="paypal">
                                                    PayPal
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12 mt-4">
                                        <button 
                                            type="submit" 
                                            className="btn btn-dark w-100 py-3 fw-bold rounded-pill text-uppercase checkout-btn"
                                            disabled={loading}
                                        >
                                            {loading ? "Processing..." : `Place Order • $${total.toFixed(2)}`}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="col-lg-5 slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="checkout-summary-container bg-white p-4 rounded-4 shadow-sm border-0 sticky-top" style={{ top: '100px' }}>
                            <h4 className="fw-bold mb-4 font-playfair">Order Summary</h4>
                            
                            <div className="order-items-scroll pe-2 mb-4">
                                {cartItems.map(item => {
                                    const product = item.productId || item;
                                    const imgSrc = product.images?.[0] || product.img || product.image || "https://via.placeholder.com/60";
                                    return (
                                        <div key={item._id || item.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                            <div className="position-relative">
                                                <img src={imgSrc.startsWith('http') || imgSrc.startsWith('data:') ? imgSrc : `http://localhost:5001/uploads/${imgSrc}`} 
                                                     alt={product.name} 
                                                     className="rounded" 
                                                     style={{ width: '60px', height: '60px', objectFit: 'cover' }} 
                                                     onError={(e) => { e.target.src = "https://via.placeholder.com/60"; }}
                                                />
                                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                                                    {item.quantity}
                                                </span>
                                            </div>
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 fw-bold">{product.name}</h6>
                                            </div>
                                            <div className="ms-auto fw-bold">
                                                ${(Number(product.price || 0) * Number(item.quantity || 0)).toFixed(2)}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            <div className="d-flex justify-content-between mb-2 text-muted">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2 text-muted">
                                <span>Shipping</span>
                                <span className="text-success">Free</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3 text-muted">
                                <span>Tax (8%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-0">
                                <span className="fw-bold fs-5">Total</span>
                                <b className="fs-4 text-pink" style={{ color: '#e85d75' }}>${total.toFixed(2)}</b>
                            </div>
                            
                            <div className="text-center mt-4 pt-3 mt-auto">
                                <p className="text-muted small mb-0 d-flex align-items-center justify-content-center gap-2">
                                    <FaShieldAlt className="text-success" /> Safe & Secure Checkout
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
