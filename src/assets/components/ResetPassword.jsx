import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaLock, FaArrowRight, FaShieldAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import "../css/style.css";

function ResetPassword() {
  const [formData, setFormData] = useState({ otp: "", password: "", cpassword: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const API_BASE_URL = "http://localhost:5001";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReset = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.cpassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Verify OTP (if your backend requires separate verification first)
      // For simplicity, some backends handle both in one 'reset' call.
      // Based on the refactored logic provided earlier, we might need to verify first.

      const verifyRes = await axios.post(`${API_BASE_URL}/verify-forget-otp`, { otp: formData.otp });

      if (verifyRes.status === 200) {
        const resetRes = await axios.post(`${API_BASE_URL}/reset-password`, {
          password: formData.password,
          cpassword: formData.cpassword
        });

        if (resetRes.status === 200) {
          toast.success("Password reset successful! Redirecting to login...");
          setTimeout(() => navigate("/login"), 3000);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.status || "Reset failed. Please verify your OTP or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-logo-container">
            <span className="brand-icon"><FaShieldAlt /></span>
          </div>
          <h2>Reset Password</h2>
          <p>We've sent a code to <b>{email || "your email"}</b></p>
        </div>

        <form className="auth-form" onSubmit={handleReset}>
          <div className="input-box">
            <label>6-Digit OTP</label>
            <div className="input-field">
              <FaShieldAlt className="pink-icon" />
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                maxLength="6"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-box">
            <label>New Password</label>
            <div className="input-field">
              <FaLock className="pink-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="New Password"
                onChange={handleChange}
                required
              />
              <span className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div className="input-box">
            <label>Confirm New Password</label>
            <div className="input-field">
              <FaLock className="pink-icon" />
              <input
                type="password"
                name="cpassword"
                placeholder="Confirm New Password"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
            <FaArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          Didn't receive code? <Link to="/forgot-password" state={{ email }}>Resend OTP</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
