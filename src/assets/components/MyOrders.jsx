import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { useNavigate } from "react-router-dom";
import { FaBoxOpen, FaEye, FaTimes } from "react-icons/fa";
import axios from "axios";
import "../css/style.css";

const API_BASE_URL = "http://localhost:5001";

const MyOrders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            const userId = localStorage.getItem("userId");
            if (!userId) {
                // Not logged in
                setOrders([]);
                return;
            }
            try {
                const response = await axios.get(`${API_BASE_URL}/get-orders/${userId}`);
                if (response.data && response.data.data) {
                    setOrders(response.data.data.reverse()); // Show newest first
                }
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
        };
        fetchOrders();
    }, []);

    const viewOrderDetails = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    const getStatusColor = (status) => {
        switch(status?.toLowerCase()) {
            case 'processing': return '#17a2b8';
            case 'shipped': return '#007bff';
            case 'delivered': return '#28a745';
            default: return '#ffc107';
        }
    };

    if (orders.length === 0) {
        return (
            <div className="container py-5 text-center fade-in my-5">
                <FaBoxOpen size={60} color="#ddd" className="mb-3" />
                <h2 className="fw-bold font-playfair mb-3">No Orders Yet</h2>
                <p className="text-muted mb-4">You haven't placed any orders. Start browsing our collection!</p>
                <button 
                    className="btn btn-dark px-4 py-2 rounded-pill fw-bold text-uppercase"
                    onClick={() => navigate("/shop")}
                    style={{ transition: 'all 0.3s', backgroundColor: '#e85d75', border: 'none' }}
                >
                    Shop Now
                </button>
            </div>
        );
    }

    return (
        <div className="container py-5 fade-in">
            <h2 className="fw-bold font-playfair mb-4">My Orders</h2>
            
            <div className="table-responsive shadow-sm rounded-4 border-0">
                <table className="table table-hover align-middle mb-0 bg-white">
                    <thead className="bg-light">
                        <tr>
                            <th className="py-3 px-4 font-poppins text-muted">Order ID</th>
                            <th className="py-3 px-4 font-poppins text-muted">Date</th>
                            <th className="py-3 px-4 font-poppins text-muted">Total</th>
                            <th className="py-3 px-4 font-poppins text-muted">Status</th>
                            <th className="py-3 px-4 font-poppins text-muted text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => {
                            const dateStr = new Date(order.createdAt || Date.now()).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
                            return (
                            <tr key={order._id || order.id}>
                                <td className="py-3 px-4 fw-bold">{(order._id || order.id || "").substring(order._id ? order._id.length - 6 : 0).toUpperCase()}</td>
                                <td className="py-3 px-4 text-muted">{dateStr}</td>
                                <td className="py-3 px-4 fw-bold text-dark">${(order.totalAmount || order.total || 0).toFixed(2)}</td>
                                <td className="py-3 px-4">
                                    <span 
                                        className="badge rounded-pill px-3 py-2 text-capitalize" 
                                        style={{ backgroundColor: getStatusColor(order.status || 'pending') }}
                                    >
                                        {order.status || 'Pending'}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <button 
                                        className="btn btn-sm btn-outline-dark rounded-pill px-3"
                                        onClick={() => viewOrderDetails(order)}
                                    >
                                        <FaEye className="me-2" /> View
                                    </button>
                                </td>
                            </tr>
                        )})}
                    </tbody>
                </table>
            </div>

            {/* Order Details Modal - rendered via Portal to avoid footer overlap */}
            {showModal && selectedOrder && ReactDOM.createPortal(
                <div
                    style={{
                        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        zIndex: 99999,
                        overflowY: 'auto',
                        padding: '40px 16px'
                    }}
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="bg-white rounded-4 shadow-lg p-4 mx-auto slide-up"
                        style={{ width: '100%', maxWidth: '600px', position: 'relative' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
                            <h4 className="fw-bold font-playfair mb-0">Order Details</h4>
                            <button
                                className="btn btn-sm btn-outline-danger rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: '32px', height: '32px' }}
                                onClick={() => setShowModal(false)}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="row mb-4">
                            <div className="col-sm-6 mb-3 mb-sm-0">
                                <p className="text-muted mb-1 small">Order ID</p>
                                <h6 className="fw-bold">{selectedOrder._id || selectedOrder.id}</h6>
                            </div>
                            <div className="col-sm-6">
                                <p className="text-muted mb-1 small">Date Placed</p>
                                <h6 className="fw-bold">{new Date(selectedOrder.createdAt || Date.now()).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</h6>
                            </div>
                        </div>

                        <h6 className="fw-bold mb-3 font-poppins">Purchased Items</h6>
                        <div className="pe-2 mb-4" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                            {selectedOrder.items && selectedOrder.items.map((item, idx) => {
                                const product = item.productId || item;
                                const img = product.images?.[0] || product.img || product.image || "";
                                const price = item.price || product.price || 0;
                                const name = product.name || "Unknown Product";
                                return (
                                <div key={idx} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                    <img
                                        src={img.startsWith('http') || img.startsWith('data:') ? img : `${API_BASE_URL}/uploads/${img}`}
                                        alt={name}
                                        className="rounded"
                                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/60"; }}
                                    />
                                    <div className="ms-3 flex-grow-1">
                                        <h6 className="mb-0 fw-bold">{name}</h6>
                                        <span className="text-muted small">Qty: {item.quantity}</span>
                                    </div>
                                    <div className="ms-auto fw-bold text-dark">
                                        ${(price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            )})}
                        </div>

                        { (() => {
                            let total = selectedOrder.totalAmount || selectedOrder.total || 0;
                            let subtotal = selectedOrder.subtotal || (total / 1.08);
                            let tax = selectedOrder.tax || (total - subtotal);
                            return (
                                <>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-muted">Subtotal</span>
                                        <span className="fw-medium">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-muted">Tax</span>
                                        <span className="fw-medium">${tax.toFixed(2)}</span>
                                    </div>
                                    <hr />
                                    <div className="d-flex justify-content-between">
                                        <span className="fw-bold fs-5">Total</span>
                                        <b className="fs-5" style={{ color: '#e85d75' }}>${total.toFixed(2)}</b>
                                    </div>
                                </>
                            );
                        })() }
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default MyOrders;
