import React from "react";
import "./assets/css/style.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Home from "./assets/components/Home";
import About from "./assets/components/About";
import Contact from "./assets/components/Contact";
import Footer from "./assets/components/Footer";
import ProductDetails from "./assets/components/ProductDetails";
import Cart from "./assets/components/Cart";
import Wishlist from "./assets/components/Wishlist";
import Shop from "./assets/components/Shop";
import Register from "./assets/components/Register";
import UserLogin from "./assets/components/Login";
import OTPVerification from "./assets/components/OTPVerification";
import ForgotPassword from "./assets/components/ForgotPassword";
import ResetPassword from "./assets/components/ResetPassword";
import Checkout from "./assets/components/Checkout";
import OrderSuccess from "./assets/components/OrderSuccess";
import MyOrders from "./assets/components/MyOrders";

import AdminLayout from "./assets/components/Admin/AdminLayout";
import Dashboard from "./assets/components/Admin/Dashboard";
import AdminLogin from "./assets/components/Admin/AdminLogin";
import AdminForgotPassword from "./assets/components/Admin/AdminForgotPassword";
import Products from "./assets/components/Admin/Products";
import Orders from "./assets/components/Admin/Orders";
import Customers from "./assets/components/Admin/Customers";
import Analytics from "./assets/components/Admin/Analytics";
import Settings from "./assets/components/Admin/Settings";
import Inquiries from "./assets/components/Admin/Inquiries";

import { CartProvider } from "./assets/context/CartContext";


const AppContent = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      {!isAdminPath && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id?" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/my-orders" element={<MyOrders />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />

        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="customers" element={<Customers />} />
              <Route path="inquiries" element={<Inquiries />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </AdminLayout>
        } />

      </Routes>
      {!isAdminPath && <Footer />}
    </>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  );
}

export default App;
