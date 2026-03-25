import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Navbar, Nav, Container, Form, InputGroup, NavDropdown } from "react-bootstrap";
import bagLogo from "../images/bag2.webp";
import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaHeart
} from "react-icons/fa";

function AppNavbar() {
  const navigate = useNavigate();
  const { cartCount, wishlistCount } = useCart();
  const [navSearch, setNavSearch] = useState("");

  const isUserLoggedIn = localStorage.getItem("userLoggedIn") === "true";
  const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
  const userName = localStorage.getItem("userName");
  const adminName = localStorage.getItem("adminName");

  const handleLogout = async () => {
    try {
      const isUser = localStorage.getItem("userLoggedIn") === "true";
      const API_BASE_URL = "http://localhost:5001";
      const endpoint = isUser ? `${API_BASE_URL}/logout` : `${API_BASE_URL}/admin-logout`;

      await axios.post(endpoint);

      localStorage.removeItem("userLoggedIn");
      localStorage.removeItem("isAdminLoggedIn");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      localStorage.removeItem("adminName");
      localStorage.removeItem("userEmail");

      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      localStorage.clear();
      navigate("/login");
    }
  };

  return (
    <Navbar expand="lg" className="bg-white py-3 sticky-top shadow-sm">
      <Container fluid className="px-lg-5">

        {/* Logo Section */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-baseline logo-brand py-0">
          <img src={bagLogo} alt="Bag Logo" className="logo-img" />
          <span className="logo-text">
            Bag<span className="logo-span">Haven</span>
          </span>
        </Navbar.Brand>

        {/* Mobile Action Icons (Visible only on mobile) */}
        <div className="d-flex d-lg-none align-items-center gap-2 ms-auto me-2">
          {/* Cart Icon */}
          <div className="position-relative nav-icon-item" onClick={() => navigate("/cart")}>
            <FaShoppingCart size={20} />
            {cartCount > 0 && <span className="position-absolute translate-middle badge rounded-pill nav-badge">{cartCount}</span>}
          </div>
          {/* Wishlist Icon */}
          <div className="position-relative nav-icon-item" onClick={() => navigate("/wishlist")}>
            <FaHeart size={20} />
            {wishlistCount > 0 && <span className="position-absolute translate-middle badge rounded-pill nav-badge">{wishlistCount}</span>}
          </div>
        </div>

        <Navbar.Toggle aria-controls="navbar-nav" className="border-0 shadow-none p-0" />

        {/* Collapsible Section (Links, Search, Desktop Icons) */}
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto text-center py-3 py-lg-0">
            <Nav.Link as={Link} to="/" className="px-3">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="px-3">About</Nav.Link>
            <Nav.Link as={Link} to="/shop" className="px-3">Shop</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="px-3">Contact</Nav.Link>
          </Nav>

          {/* Desktop Right Group (Search + Icons) */}
          <div className="d-flex flex-column flex-lg-row align-items-center gap-3">
            {/* Search Box */}
            <Form className="d-flex w-100" onSubmit={(e) => { e.preventDefault(); if (navSearch.trim()) { navigate(`/shop?q=${encodeURIComponent(navSearch.trim())}`); } }}>
              <InputGroup className="search-input-group w-100">
                <Form.Control
                  type="search"
                  placeholder="Search..."
                  className="small"
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                />
                <InputGroup.Text className="bg-transparent border-0 text-muted p-0" onClick={() => { if (navSearch.trim()) navigate(`/shop?q=${encodeURIComponent(navSearch.trim())}`); }}>
                  <FaSearch size={14} />
                </InputGroup.Text>
              </InputGroup>
            </Form>

            {/* Icons Hub (Visible in Collapse on both mobile/desktop for mobile overflow or desktop group) */}
            <div className="d-flex align-items-center gap-3">
              {/* Cart Icon */}
              <div className="position-relative nav-icon-item" onClick={() => navigate("/cart")}>
                <FaShoppingCart size={22} />
                {cartCount > 0 && <span className="position-absolute translate-middle badge rounded-pill nav-badge">{cartCount}</span>}
              </div>

              {/* Wishlist Icon */}
              <div className="position-relative nav-icon-item" onClick={() => navigate("/wishlist")}>
                <FaHeart size={22} />
                {wishlistCount > 0 && <span className="position-absolute translate-middle badge rounded-pill nav-badge">{wishlistCount}</span>}
              </div>

              {/* User Dropdown */}
              <NavDropdown
                title={<FaUser size={22} />}
                id="user-nav-dropdown-desktop"
                align="end"
                className="custom-dropdown"
              >
                {isUserLoggedIn || isAdminLoggedIn ? (
                  <>
                    <NavDropdown.Item disabled className="fw-bold small text-uppercase" style={{ color: '#e85d75' }}>
                      {isAdminLoggedIn ? (adminName || "Admin") : (userName || "Account")}
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    {isAdminLoggedIn && <NavDropdown.Item onClick={() => navigate("/admin/dashboard")}>Dashboard</NavDropdown.Item>}
                    {!isAdminLoggedIn && <NavDropdown.Item onClick={() => navigate("/my-orders")}>My Orders</NavDropdown.Item>}
                    <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                  </>
                ) : (
                  <>
                    <NavDropdown.Item onClick={() => navigate("/login")}>Login</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => navigate("/register")}>Register</NavDropdown.Item>
                  </>
                )}
              </NavDropdown>
            </div>
          </div>
        </Navbar.Collapse>


      </Container>


    </Navbar>
  );
}

export default AppNavbar;