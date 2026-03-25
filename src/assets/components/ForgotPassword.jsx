import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEnvelope, FaArrowRight, FaKey } from "react-icons/fa";
import "../css/style.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:5001";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/forget-password`, { email });
      if (res.status === 200) {
        toast.success("OTP sent successfully!");
        // OTP sent successfully, navigate to reset password page
        navigate("/reset-password", { state: { email } });
      }
    } catch (err) {
      toast.error(err.response?.data?.status || "Could not find an account with that email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-logo-container">
            <span className="brand-icon"><FaKey /></span>
          </div>
          <h2>Forgot Password?</h2>
          <p>No worries! Enter your email and we'll send you an OTP to reset your password.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-box">
            <label>Email Address</label>
            <div className="input-field">
              <FaEnvelope className="pink-icon" />
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Sending OTP..." : "Send Reset OTP"}
            <FaArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          Remembered your password? <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
