import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";

const OrderSuccess = () => {
    const navigate = useNavigate();
    const [orderId, setOrderId] = useState("");

    useEffect(() => {
        // Generate a random order ID for demonstration
        const randomId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
        setOrderId(randomId);
    }, []);

    // Get an estimated delivery date (3 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };

    return (
        <div className="order-success-wrapper bg-light py-5 d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div className="success-card bg-white p-5 rounded-4 shadow-lg text-center border-0 position-relative overflow-hidden fade-in-up">
                            {/* Decorative background circle */}
                            <div className="success-bg-circle"></div>
                            
                            <div className="success-icon-container mb-4 position-relative z-1">
                                <FaCheckCircle className="text-success success-icon-animate" size={80} />
                            </div>
                            
                            <h1 className="fw-bold font-playfair mb-3 position-relative z-1" style={{ color: '#222' }}>
                                Thank You!
                            </h1>
                            <h4 className="text-muted font-poppins mb-4 position-relative z-1">
                                Your order has been placed successfully.
                            </h4>
                            
                            <div className="order-details-box bg-light p-4 rounded-4 mb-4 position-relative z-1 border">
                                <p className="mb-2 text-muted fw-semibold">Order Reference ID</p>
                                <h3 className="fw-bold text-dark mb-3" style={{ letterSpacing: '2px' }}>{orderId}</h3>
                                
                                <hr className="my-3 opacity-25" />
                                
                                <p className="mb-1 text-muted">Estimated Delivery</p>
                                <p className="fw-bold text-dark mb-0 fs-5">{deliveryDate.toLocaleDateString(undefined, dateOptions)}</p>
                            </div>

                            <p className="text-muted mb-4 position-relative z-1 font-poppins" style={{ fontSize: '0.95rem' }}>
                                We've sent a confirmation email with your order details and tracking information.
                            </p>

                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center position-relative z-1">
                                <button className="btn btn-outline-dark py-3 px-4 fw-bold rounded-pill" onClick={() => navigate("/admin/orders")}>
                                    View Orders
                                </button>
                                <button className="btn btn-dark py-3 px-4 fw-bold rounded-pill text-uppercase d-flex align-items-center justify-content-center gap-2 continue-shopping-btn" onClick={() => navigate("/shop")}>
                                    <FaShoppingBag /> Continue Shopping
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
