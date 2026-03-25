import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaLock, FaEnvelope, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import "../css/style.css";

// ✅ IMPORTANT (session ke liye)
axios.defaults.withCredentials = true;

function UserLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:5001"; // ✅ FIX

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/login`,
        formData,
        { withCredentials: true } // ✅ SESSION FIX
      );

      if (res.status === 200) {
        toast.success("OTP sent to your email!");

        // ✅ email save for OTP page
        localStorage.setItem("userEmail", formData.email);

        navigate("/verify-otp", {
          state: { email: formData.email }
        });
      }

    } catch (err) {
      toast.error(
        err.response?.data?.status || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-logo-container">
            <span className="brand-icon">🎒</span>
          </div>
          <h2>Welcome Back</h2>
          <p>Login to your BagHaven account</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-box">
            <label>Email Address</label>
            <div className="input-field">
              <FaEnvelope className="pink-icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="john@example.com"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-box">
            <label>Password</label>
            <div className="input-field">
              <FaLock className="pink-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                placeholder="••••••••"
                onChange={handleChange}
                required
              />
              <span
                className="pwd-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <Link
              to="/forgot-password"
              style={{
                fontSize: "13px",
                color: "var(--primary-pink)",
                fontWeight: "600"
              }}
            >
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Sending OTP..." : "Login"}
            <FaArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          New here? <Link to="/register">Create Account</Link>
          <br />
          <Link
            to="/register"
            style={{
              fontSize: "13px",
              display: "inline-block",
              marginTop: "10px"
            }}
          >
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;