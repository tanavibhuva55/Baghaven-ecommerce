import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch, FaTimes, FaEye, FaPrint } from "react-icons/fa";
import axios from "axios";
import "./AdminStyles.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const API_BASE_URL = "http://localhost:5001";

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/orders`);
      if (response.data && response.data.data) {
        // Reverse array to show newest first
        setOrders(response.data.data.reverse());
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.post(`${API_BASE_URL}/update-order-status/${orderId}`, { status: newStatus });
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status");
    }
  };

  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.post(`${API_BASE_URL}/delete-order/${id}`);
        setOrders(orders.filter(o => o._id !== id));
      } catch (error) {
        console.error("Error deleting order:", error);
        alert("Failed to delete order");
      }
    }
  };

  const filteredOrders = orders.filter(order => {
    const orderId = order._id?.toLowerCase() || "";
    const customer = order.userId?.name?.toLowerCase() || "";
    const product = order.items && order.items.length > 0 ? (order.items[0].productId?.name?.toLowerCase() || "") : "";

    const matchesSearch = orderId.includes(searchTerm.toLowerCase()) ||
      customer.includes(searchTerm.toLowerCase()) ||
      product.includes(searchTerm.toLowerCase());

    // Make status case-insensitive match just in case
    const matchesStatus = !statusFilter || (order.status && order.status.toLowerCase() === statusFilter.toLowerCase());

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      "pending": "#ffc107",
      "processing": "#17a2b8",
      "shipped": "#007bff",
      "delivered": "#28a745",
      "cancelled": "#dc3545"
    };
    return colors[(status || "").toLowerCase()] || "#6c757d";
  };

  return (
    <div className="orders-section">
      <div className="section-header">
        <h1>Order Management</h1>
        <div className="header-stats">
          <div className="stat-mini">
            <span>Total Orders:</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="stat-mini">
            <span>Pending:</span>
            <strong>{orders.filter(o => o.status && o.status.toLowerCase() === "pending").length}</strong>
          </div>
          <div className="stat-mini">
            <span>Delivered:</span>
            <strong>{orders.filter(o => o.status && o.status.toLowerCase() === "delivered").length}</strong>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by Order ID, Customer, or Product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="status-filter">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td className="order-id">{order._id.substring(order._id.length - 6).toUpperCase()}</td>
                  <td>{order.userId?.name || "Unknown"}</td>
                  <td>{order.items && order.items.length > 0 ? order.items[0].productId?.name : "N/A"}</td>
                  <td>{order.items && order.items.length > 0 ? order.items[0].quantity : 0}</td>
                  <td className="amount">${order.totalAmount}</td>
                  <td>
                    <div className="status-dropdown">
                      <select
                        value={(order.status || "pending").toLowerCase()}
                        onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <span className="status-dot" style={{ backgroundColor: getStatusColor(order.status) }}></span>
                    </div>
                  </td>
                  <td>
                    <span className={`payment-badge paid`}>
                      Paid
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="action-buttons">
                    <button
                      className="btn-small btn-view"
                      onClick={() => handleViewOrder(order)}
                      title="View Details"
                    >
                      <FaEye />
                    </button>
                    <button className="btn-small btn-edit" title="Print">
                      <FaPrint />
                    </button>
                    <button
                      className="btn-small btn-delete"
                      onClick={() => handleDeleteOrder(order._id)}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-data">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details - {selectedOrder._id}</h2>
              <button className="close-modal" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="order-details">
              <div className="detail-row">
                <div className="detail-column">
                  <h4>Customer Information</h4>
                  <p><strong>Name:</strong> {selectedOrder.userId?.name || "Unknown"}</p>
                  <p><strong>Address:</strong> {selectedOrder.userId?.address || "N/A"}</p>
                  <p><strong>Email:</strong> {selectedOrder.userId?.email || "N/A"}</p>
                </div>
                <div className="detail-column">
                  <h4>Order Summary</h4>
                  <p><strong>Order Date:</strong> {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> <span style={{ color: getStatusColor(selectedOrder.status), fontWeight: "bold", textTransform: "capitalize" }}>{selectedOrder.status || "Pending"}</span></p>
                  <p><strong>Payment:</strong> Paid</p>
                </div>
              </div>

              <div className="detail-section">
                <h4>Products</h4>
                <table className="detail-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items && selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.productId?.name || "Product"}</td>
                        <td>{item.quantity}</td>
                        <td>${item.productId?.price || (selectedOrder.totalAmount / item.quantity).toFixed(2)}</td>
                        <td>${(item.productId?.price * item.quantity).toFixed(2) || selectedOrder.totalAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="order-total">
                <h4>Total Amount: <span className="amount-value">${selectedOrder.totalAmount}</span></h4>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
                <button type="button" className="btn-primary">
                  <FaPrint /> Print Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
