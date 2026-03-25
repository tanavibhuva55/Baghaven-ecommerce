import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import "./AdminStyles.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    _id: "",
    name: "",
    email: "",
    phone: "",
    city: "",
    status: "Active",
  });

  const API_BASE_URL = "http://localhost:5001";

  const fetchCustomersAndOrders = async () => {
    try {
      const [usersRes, ordersRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/admin/users`),
        axios.get(`${API_BASE_URL}/admin/orders`)
      ]);
      const usersData = usersRes.data?.data || [];
      const ordersData = ordersRes.data?.data || [];
      
      const combined = usersData.map(user => {
        // filter orders where order.userId._id matches user._id
        const userOrdersCount = ordersData.filter(o => o.userId && o.userId._id === user._id).length;
        return {
          ...user,
          status: "Active", 
          ordersCount: userOrdersCount
        };
      });
      setCustomers(combined);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCustomersAndOrders();
  }, []);

  const handleEditCustomer = (customer) => {
    setIsEditing(true);
    setFormData(customer);
    setShowModal(true);
  };

  const handleDeleteCustomer = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        await axios.delete(`${API_BASE_URL}/admin/user/${id}`);
        setCustomers(customers.filter(c => c._id !== id));
      } catch (error) {
        console.error("Error deleting user:", error);
        alert("Failed to delete user");
      }
    }
  };

  const handleSaveCustomer = async (e) => {
    e.preventDefault();
    if (isEditing) {
      try {
        await axios.put(`${API_BASE_URL}/admin/user/${formData._id}`, formData);
        setCustomers(customers.map(c => c._id === formData._id ? { ...c, ...formData } : c));
        setShowModal(false);
      } catch (error) {
        console.error("Error updating user:", error);
        alert("Failed to update user");
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const filteredCustomers = customers.filter(customer =>
    (customer.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.city || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="customers-section">
      <div className="section-header">
        <h1>Customer Management</h1>
        <div className="header-stats">
          <div className="stat-mini">
            <span>Total Customers:</span>
            <strong>{customers.length}</strong>
          </div>
          <div className="stat-mini">
            <span>Active:</span>
            <strong>{customers.filter(c => c.status === "Active").length}</strong>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch />
        <input
          type="text"
          placeholder="Search customers by name, email, or city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Customers Grid */}
      <div className="customers-grid">
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer) => (
            <div key={customer._id} className="customer-card">
              <div className="customer-header">
                <div className="customer-avatar">{(customer.name || "U").charAt(0).toUpperCase()}</div>
                <div className="customer-status">
                  <span className={`status-dot ${(customer.status || "active").toLowerCase()}`}></span>
                  {customer.status || "Active"}
                </div>
              </div>

              <div className="customer-info">
                <h3>{customer.name}</h3>
                <p className="customer-email">
                  <FaEnvelope /> {customer.email}
                </p>
                <p className="customer-phone">
                  <FaPhone /> {customer.phone}
                </p>
                <p className="customer-city">
                  <FaMapMarkerAlt /> {customer.city}
                </p>
              </div>

              <div className="customer-stats">
                <div className="stat">
                  <span className="label">Total Orders</span>
                  <span className="value">{customer.ordersCount || 0}</span>
                </div>
              </div>

              <div className="customer-actions">
                <button
                  className="btn-small btn-edit"
                  onClick={() => handleEditCustomer(customer)}
                  title="Edit"
                >
                  <FaEdit /> Edit
                </button>
                <button
                  className="btn-small btn-delete"
                  onClick={() => handleDeleteCustomer(customer._id)}
                  title="Delete"
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">No customers found</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Customer</h2>
              <button className="close-modal" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveCustomer}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleInputChange}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Update Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
