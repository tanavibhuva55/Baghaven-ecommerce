import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaLock, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import "../css/style.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "", city: "", password: "", confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:5001";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match."); return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/register`, {
        name: formData.name, email: formData.email, phone: formData.phone,
        address: formData.address, city: formData.city, password: formData.password
      });
      if (res.status === 201) {
        toast.success("Account created successfully!");
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (err) {
      toast.error(err.response?.data?.status || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Logo & Header Section - Centered and Top */}
        <div className="auth-header">
          <div className="brand-logo-container">
            <span className="brand-icon">🎒</span>
          </div>
          <h2>BagHaven</h2>
          <p>Join the BagHaven community</p>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-grid">
            <div className="input-box">
              <label>Full Name</label>
              <div className="input-field">
                <FaUser className="pink-icon" />
                <input type="text" name="name" placeholder="John Doe" onChange={handleChange} required />
              </div>
            </div>

            <div className="input-box">
              <label>Email Address</label>
              <div className="input-field">
                <FaEnvelope className="pink-icon" />
                <input type="email" name="email" placeholder="john@example.com" onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-box">
              <label>Phone Number</label>
              <div className="input-field">
                <FaPhone className="pink-icon" />
                <input type="text" name="phone" maxLength="10" placeholder="9876543210" onChange={handleChange} required />
              </div>
            </div>
            <div className="input-box">
              <label>City</label>
              <div className="input-field">
                <FaCity className="pink-icon" />
                <input type="text" name="city" placeholder="Mumbai" onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="input-box">
            <label>Complete Address</label>
            <div className="input-field">
              <FaMapMarkerAlt className="pink-icon" />
              <input type="text" name="address" placeholder="123 Street, Area Name" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-grid">
            <div className="input-box">
              <label>Password</label>
              <div className="input-field">
                <FaLock className="pink-icon" />
                <input type={showPassword ? "text" : "password"} name="password" placeholder="••••••••" onChange={handleChange} required />
                <span className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
            <div className="input-box">
              <label>Confirm Password</label>
              <div className="input-field">
                <FaLock className="pink-icon" />
                <input type="password" name="confirmPassword" placeholder="••••••••" onChange={handleChange} required />
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
            <FaArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          Already a member? <Link to="/login">LogIn</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;