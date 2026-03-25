import React, { useEffect, useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Trigger entrance animations after component mounts
        setIsVisible(true);
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:5001/contact", formData);
            if (response.status === 200) {
                toast.success("Inquiry submitted successfully!");
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    subject: "",
                    message: ""
                });
            }
        } catch (error) {
            console.error("Error submitting inquiry:", error);
            toast.error(error.response?.data?.message || "Error submitting inquiry. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <div className={`contact-hero ${isVisible ? 'animate-in' : ''}`}>
                <h1>Get In Touch</h1>
                <p>We'd love to hear from you. Discover the finest selections and reach out for any inquiries.</p>
            </div>

            {/* Main Content Area */}
            <div className="contact-container">
                {/* Contact Information Cards */}
                <div className={`contact-info ${isVisible ? 'slide-up' : ''}`}>
                    <div className="info-card">
                        <div className="icon-circle">
                            <FaPhoneAlt />
                        </div>
                        <h3>Phone</h3>
                        <p>+1 (555) 123-4567</p>
                        <p>Mon-Fri, 9am - 6pm</p>
                    </div>

                    <div className="info-card">
                        <div className="icon-circle">
                            <FaEnvelope />
                        </div>
                        <h3>Email</h3>
                        <p>hello@baghaven.com</p>
                        <p>support@baghaven.com</p>
                    </div>

                    <div className="info-card">
                        <div className="icon-circle">
                            <FaMapMarkerAlt />
                        </div>
                        <h3>Location</h3>
                        <p>123 Fashion Ave</p>
                        <p>New York, NY 10001</p>
                    </div>
                </div>

                {/* Contact Form Area */}
                <div className={`contact-form-wrapper ${isVisible ? 'slide-up-delayed' : ''}`}>
                    <h2>Send Us a Message</h2>
                    <p className="form-subtitle">For bespoke orders, styling advice, or general inquiries.</p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group row">
                            <div className="input-box">
                                <input 
                                    type="text" 
                                    id="firstName" 
                                    placeholder=" " 
                                    required 
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                                <label htmlFor="firstName">First Name</label>
                            </div>
                            <div className="input-box">
                                <input 
                                    type="text" 
                                    id="lastName" 
                                    placeholder=" " 
                                    required 
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                                <label htmlFor="lastName">Last Name</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <div className="input-box">
                                <input 
                                    type="email" 
                                    id="email" 
                                    placeholder=" " 
                                    required 
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <label htmlFor="email">Email Address</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <div className="input-box">
                                <input 
                                    type="text" 
                                    id="subject" 
                                    placeholder=" " 
                                    required 
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                                <label htmlFor="subject">Subject</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <div className="input-box">
                                <textarea 
                                    id="message" 
                                    rows="5" 
                                    placeholder=" " 
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                                <label htmlFor="message">Your Message</label>
                            </div>
                        </div>

                        <button type="submit" className="submit-btn hover-accent" disabled={loading}>
                            <span>{loading ? "Sending..." : "Send Message"}</span>
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
