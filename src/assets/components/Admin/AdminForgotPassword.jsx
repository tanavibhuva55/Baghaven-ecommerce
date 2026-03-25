import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import "./AdminStyles.css";

// Global axios setting
axios.defaults.withCredentials = true;

function AdminForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Backend API URL
  const API_URL = "http://localhost:5001/admin-forget-password";

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        API_URL,
        { email },
        { withCredentials: true }
      );

      if (res.status === 200 && res.data.success) {
        toast.success("Reset OTP sent to your email!");
        // Navigate to reset password page or back to login
        // Assuming there is a reset-password page for admin, or using the same one
        navigate("/admin/login");
      } else {
        toast.error(res.data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Server error. Please try again later.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <div className="login-header">
          <div className="login-logo">
            <h1>🎒 BagHaven</h1>
            <p>Admin Forgot Password</p>
          </div>
        </div>

        <form onSubmit={handleReset}>
          <div className="form-group">
            <label><FaEnvelope /> Email Address</label>
            <input
              type="email"
              placeholder="admin@baghaven.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <Link to="/admin/login" className="forgot-password-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <FaArrowLeft /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminForgotPassword;
