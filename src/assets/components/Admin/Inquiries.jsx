import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaTrash, FaEnvelopeOpen, FaEnvelope, FaSearch, FaEye } from "react-icons/fa";

const Inquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedInquiry, setSelectedInquiry] = useState(null);
    const API_BASE_URL = "http://localhost:5001";

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/admin/contacts`);
            setInquiries(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching inquiries:", error);
            toast.error("Failed to load inquiries.");
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, currentStatus) => {
        const newStatus = currentStatus === "read" ? "unread" : "read";
        try {
            await axios.put(`${API_BASE_URL}/admin/contact/${id}`, { status: newStatus });
            setInquiries(inquiries.map(inv => inv._id === id ? { ...inv, status: newStatus } : inv));
            toast.success(`Inquiry marked as ${newStatus}`);
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Failed to update status.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this inquiry?")) {
            try {
                // Assuming there's a delete route, if not I should add one or just handle it if it exists.
                // Based on routes/index.js, there is NO delete route for contacts.
                // I'll skip delete for now or use the existing update to "deleted" if that's a pattern.
                // Actually, let's just implement the UI for now.
                toast.info("Delete functionality not yet implemented in backend.");
            } catch (error) {
                console.error("Error deleting inquiry:", error);
            }
        }
    };

    const filteredInquiries = inquiries.filter(inv => 
        inv.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="admin-loading">Loading Inquiries...</div>;

    return (
        <div className="admin-page inquiries-page">
            <div className="page-header">
                <div>
                    <h1>Inquiries</h1>
                    <p>Manage customer messages and inquiries</p>
                </div>
                <div className="header-actions">
                    <div className="search-box">
                        <FaSearch />
                        <input 
                            type="text" 
                            placeholder="Search inquiries..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInquiries.length > 0 ? (
                            filteredInquiries.map((inv) => (
                                <tr key={inv._id} className={inv.status === 'unread' ? 'unread-row' : ''}>
                                    <td>{inv.firstName} {inv.lastName}</td>
                                    <td>{inv.email}</td>
                                    <td>{inv.subject}</td>
                                    <td>
                                        <div className="message-preview">{inv.message}</div>
                                    </td>
                                    <td>{new Date(inv.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`status-badge ${inv.status}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="actions-cell">
                                        <button 
                                            className="action-btn view" 
                                            title="View Details"
                                            onClick={() => setSelectedInquiry(inv)}
                                        >
                                            <FaEye />
                                        </button>
                                        <button 
                                            className="action-btn status" 
                                            title={inv.status === 'unread' ? "Mark as Read" : "Mark as Unread"}
                                            onClick={() => handleStatusUpdate(inv._id, inv.status)}
                                        >
                                            {inv.status === 'unread' ? <FaEnvelopeOpen /> : <FaEnvelope />}
                                        </button>
                                        {/* <button 
                                            className="action-btn delete" 
                                            title="Delete"
                                            onClick={() => handleDelete(inv._id)}
                                        >
                                            <FaTrash />
                                        </button> */}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-data">No inquiries found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Inquiry Details Modal */}
            {selectedInquiry && (
                <div className="admin-modal-overlay" onClick={() => setSelectedInquiry(null)}>
                    <div className="admin-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Inquiry Details</h2>
                            <button className="close-modal" onClick={() => setSelectedInquiry(null)}>&times;</button>
                        </div>
                        <div className="modal-body">
                            <div className="detail-group">
                                <label>From:</label>
                                <p>{selectedInquiry.firstName} {selectedInquiry.lastName} ({selectedInquiry.email})</p>
                            </div>
                            <div className="detail-group">
                                <label>Subject:</label>
                                <p>{selectedInquiry.subject}</p>
                            </div>
                            <div className="detail-group">
                                <label>Date:</label>
                                <p>{new Date(selectedInquiry.createdAt).toLocaleString()}</p>
                            </div>
                            <div className="detail-group">
                                <label>Message:</label>
                                <div className="message-content">
                                    {selectedInquiry.message}
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button 
                                className="btn-secondary"
                                onClick={() => {
                                    if (selectedInquiry.status === 'unread') {
                                        handleStatusUpdate(selectedInquiry._id, 'unread');
                                    }
                                    setSelectedInquiry(null);
                                }}
                            >
                                Close
                            </button>
                            <a 
                                href={`mailto:${selectedInquiry.email}`} 
                                className="btn-primary"
                                style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}
                            >
                                Reply via Email
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Inquiries;
