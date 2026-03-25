import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaLock, FaArrowRight, FaEnvelopeOpenText } from "react-icons/fa";
import "../css/style.css";

// ✅ IMPORTANT (SESSION FIX)
axios.defaults.withCredentials = true;

function OTPVerification() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ EMAIL FIX (fallback added)
  const email =
    location.state?.email || localStorage.getItem("userEmail");

  // ✅ API FIX
  // ✅ API FIX
  const API_BASE_URL = "http://localhost:5001";

  // Redirect if email missing
  useEffect(() => {
    if (!email) {
      navigate("/login");
      toast.error("Please login first to receive OTP");
    }
  }, [email, navigate]);

  // Timer logic
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // ✅ VERIFY OTP (FIXED)
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/verify`,
        { otp }, // ✅ ONLY OTP भेजना है
        { withCredentials: true }
      );

      if (res.status === 200) {
        toast.success("Login Successful! Welcome to BagHaven.");

        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userId", res.data.userId);
        localStorage.setItem("userName", res.data.name || res.data.username || email || "User");

        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.status || "Invalid OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ RESEND OTP (FIXED)
  const handleResendOTP = async () => {
    try {
      setLoading(true);

      await axios.post(
        `${API_BASE_URL}/resend-otp`,
        { email }, // ✅ correct API
        { withCredentials: true }
      );

      toast.success("A new OTP has been sent to your email!");

      setTimer(30);
      setCanResend(false);
      setOtp("");
    } catch (err) {
      toast.error(
        err.response?.data?.status || "Failed to resend OTP"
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
            <span className="brand-icon">
              <FaEnvelopeOpenText />
            </span>
          </div>
          <h2>Verify Your Email</h2>
          <p>
            Enter the 6-digit OTP sent to <b>{email || "your email"}</b>
          </p>
        </div>

        <form className="auth-form" onSubmit={handleVerify}>
          <div className="input-box">
            <label>6-Digit OTP</label>
            <div className="input-field">
              <FaLock className="pink-icon" />
              <input
                type="text"
                placeholder="123456"
                maxLength="6"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
                required
                style={{
                  textAlign: "center",
                  letterSpacing: "4px",
                  fontWeight: "bold"
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
            <FaArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          Didn't receive code?{" "}
          {canResend ? (
            <button
              type="button"
              onClick={handleResendOTP}
              style={{
                background: "none",
                border: "none",
                color: "var(--primary-pink)",
                fontWeight: "700",
                cursor: "pointer",
                textDecoration: "underline",
                padding: 0
              }}
            >
              Resend Now
            </button>
          ) : (
            <span style={{ color: "#888", fontWeight: "600" }}>
              Resend in {timer}s
            </span>
          )}
          <br />
          <Link
            to="/login"
            style={{
              fontSize: "13px",
              display: "inline-block",
              marginTop: "15px"
            }}
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OTPVerification;