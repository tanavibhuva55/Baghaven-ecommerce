import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaLock, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import "./AdminStyles.css";

// Global axios setting: Cookies ko backend bhejne ke liye compulsory hai
axios.defaults.withCredentials = true;

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // Backend API URL
  const API_URL = "http://localhost:5001/admin-login";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        API_URL,
        { email, password },
        { withCredentials: true } // Request level pe bhi extra safety
      );

      // Agar backend se success true aata hai aur status 200 hai
      if (res.status === 200 && res.data.success) {

        // 1. Local storage set karein (Protected Routes ke kaam aayega)
        localStorage.setItem("isAdminLoggedIn", "true");
        localStorage.setItem("adminName", res.data.name || "Admin");

        // 2. Turant dashboard par navigate karein
        toast.success("Admin Login Successful!");
        navigate("/admin/dashboard");

      } else {
        toast.error("Invalid response from server. Please try again.");
      }

    } catch (err) {
      // Backend error message handle karein (e.g., "Invalid admin credentials")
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
            <p>Admin Dashboard</p>
          </div>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label><FaUser /> Email Address</label>
            <input
              type="email"
              placeholder="admin@baghaven.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label><FaLock /> Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '5px' }}>
              <Link to="/admin/forgot-password" title="Forgot Password?" className="forgot-password-link">
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>
        {/* <div className="login-footer">
            <p>Don't have an account? <Link to="/register" style={{ color: 'var(--primary-dark)', fontWeight: '600' }}>Register here</Link></p>
          </div> */}
      </div>
    </div>
  );
}

export default AdminLogin;