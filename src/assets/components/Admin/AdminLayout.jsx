import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaSignOutAlt, FaHome, FaBox, FaUsers, FaClipboard, FaChartBar, FaCog, FaBell, FaUser, FaShoppingBag, FaEnvelope } from "react-icons/fa";
import axios from "axios";
import "./AdminStyles.css";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const API_BASE_URL = "http://localhost:5001";

  useEffect(() => {
    // Key ko wahi rakhein jo aapne Login page par set ki hai
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/admin/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchNotifications = async () => {
        try {
          const [ordersRes, productsRes, inquiriesRes] = await Promise.all([
            axios.get(`${API_BASE_URL}/admin/orders`),
            axios.get(`${API_BASE_URL}/products`),
            axios.get(`${API_BASE_URL}/admin/contacts`)
          ]);

          let notifs = [];

          const orders = ordersRes.data?.data || [];
          const pendingOrders = orders.filter(o => (o.status || "pending").toLowerCase() === "pending");
          if (pendingOrders.length > 0) {
            notifs.push({
              id: "pending-orders",
              message: `You have ${pendingOrders.length} pending order(s) to process.`,
              time: "Action Required",
              type: "orders"
            });
          }

          const products = productsRes.data?.data || [];
          const lowStock = products.filter(p => p.stock < 5);
          if (lowStock.length > 0) {
            notifs.push({
              id: "low-stock",
              message: `${lowStock.length} product(s) are running low on stock.`,
              time: "Attention",
              type: "stock"
            });
          }

          const inquiries = inquiriesRes.data?.data || [];
          const unreadInquiries = inquiries.filter(i => (i.status || "unread").toLowerCase() === "unread");
          if (unreadInquiries.length > 0) {
            notifs.push({
              id: "unread-inquiries",
              message: `You have ${unreadInquiries.length} new customer inquiry(s).`,
              time: "New Message",
              type: "inquiries"
            });
          }

          setNotifications(notifs);
        } catch (error) {
          console.error("Error fetching notifications:", error);
        }
      };
      fetchNotifications();
    }
  }, [isAuthenticated, location.pathname]);

  const handleLogout = () => {
    // Logout ke waqt bhi sahi key remove karein
    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuItems = [
    { path: "/admin/dashboard", label: "Dashboard", icon: <FaHome /> },
    { path: "/admin/products", label: "Products", icon: <FaBox /> },
    { path: "/admin/customers", label: "Customers", icon: <FaUsers /> },
    { path: "/admin/orders", label: "Orders", icon: <FaClipboard /> },
    { path: "/admin/inquiries", label: "Inquiries", icon: <FaEnvelope /> },
    { path: "/admin/analytics", label: "Analytics", icon: <FaChartBar /> },
    { path: "/admin/settings", label: "Settings", icon: <FaCog /> },
  ];

  const isActive = (path) => location.pathname === path;

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo-section">
            <img src={require("../../images/bag1.webp")} alt="BagHaven" className="sidebar-bag-img" />
            <h2 className="sidebar-brand">BagHaven</h2>
          </div>
          <button className="sidebar-toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`nav-item ${isActive(item.path) ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-left">
            <button className="toggle-sidebar-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <FaBars />
            </button>
            <div className="header-brand">
              <div className="brand-logo">
                <FaShoppingBag />
              </div>
              <div className="brand-text">
                <h2>BagHaven</h2>
                <p>Admin Panel</p>
              </div>
            </div>
          </div>
          <div className="header-right">
            <div className="notification-wrapper" ref={dropdownRef} style={{ position: "relative" }}>
              <button
                className="notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <FaBell />
                {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
              </button>

              {showNotifications && (
                <div className="notifications-dropdown" style={{
                  position: "absolute",
                  top: "120%",
                  right: "0",
                  width: "300px",
                  background: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  borderRadius: "8px",
                  zIndex: 1000,
                  overflow: "hidden",
                  border: "1px solid #eee"
                }}>
                  <div className="dropdown-header" style={{ padding: "12px 16px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--light-pink)" }}>
                    <h3 style={{ margin: 0, fontSize: "16px", color: "var(--dark-pink)" }}>Notifications</h3>
                    <span style={{ fontSize: "12px", color: "var(--primary-pink)", cursor: "pointer", fontWeight: "bold" }} onClick={() => setNotifications([])}>Clear All</span>
                  </div>
                  <div className="dropdown-body" style={{ maxHeight: "300px", overflowY: "auto", textAlign: "left" }}>
                    {notifications.length === 0 ? (
                      <div style={{ padding: "20px", textAlign: "center", color: "#888", fontSize: "14px" }}>No new notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="notification-item" style={{ padding: "12px 16px", borderBottom: "1px solid #eee", cursor: "pointer", transition: "background 0.2s" }}
                          onClick={() => {
                            if (n.type === 'orders') navigate("/admin/orders");
                            if (n.type === 'stock') navigate("/admin/products");
                            if (n.type === 'inquiries') navigate("/admin/inquiries");
                            setShowNotifications(false);
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                        >
                          <p style={{ margin: "0 0 5px", fontSize: "14px", color: "#333", fontWeight: "500", lineHeight: "1.4" }}>{n.message}</p>
                          <span style={{ fontSize: "12px", color: "#999", fontWeight: "600" }}>{n.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="admin-user">
              <div className="user-avatar">
                <FaUser />
              </div>
              <div className="user-info">
                <p className="user-name">Admin</p>
                <p className="user-role">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="admin-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
