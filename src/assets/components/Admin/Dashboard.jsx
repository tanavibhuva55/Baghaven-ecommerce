import React, { useState, useEffect } from "react";
import { FaBox, FaUsers, FaShoppingCart, FaDollarSign, FaArrowUp, FaArrowDown, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import "./AdminStyles.css";

function Dashboard() {
  const [recentOrders, setRecentOrders] = useState([]);
  const [stats, setStats] = useState([
    { icon: <FaBox />, label: "Total Products", value: "0", change: "+0%", trend: "up" },
    { icon: <FaUsers />, label: "Total Customers", value: "0", change: "+0%", trend: "up" },
    { icon: <FaShoppingCart />, label: "Total Orders", value: "0", change: "+0%", trend: "up" },
    { icon: <FaDollarSign />, label: "Total Revenue", value: "$0", change: "+0%", trend: "up" },
  ]);

  const API_BASE_URL = "http://localhost:5001";

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productsRes, usersRes, ordersRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/products`),
          axios.get(`${API_BASE_URL}/admin/users`),
          axios.get(`${API_BASE_URL}/admin/orders`)
        ]);

        const productsCount = productsRes.data?.data?.length || 0;
        const usersCount = usersRes.data?.count || 0;
        
        const ordersData = ordersRes.data?.data || [];
        const ordersCount = ordersRes.data?.count || 0;
        
        const totalRevenue = ordersData.reduce((sum, order) => sum + (Number(order.totalAmount) || 0), 0);

        setStats([
          { icon: <FaBox />, label: "Total Products", value: productsCount.toString(), change: "+12%", trend: "up" },
          { icon: <FaUsers />, label: "Total Customers", value: usersCount.toString(), change: "+8%", trend: "up" },
          { icon: <FaShoppingCart />, label: "Total Orders", value: ordersCount.toString(), change: "+15%", trend: "up" },
          { icon: <FaDollarSign />, label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, change: "+20%", trend: "up" },
        ]);

        const sortedOrders = [...ordersData].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecentOrders(sortedOrders.slice(0, 5));

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchDashboardData();
  }, []);

  const getStatusClass = (status) => {
    return `status-${(status || "").toLowerCase()}`;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your business overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
              <p className={`stat-change ${stat.trend}`}>
                {stat.trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
                {stat.change} from last month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        <div className="chart-card">
          <h3>Weekly Revenue</h3>
          <div className="chart-placeholder">
            <div className="bar-chart">
              <div className="bar" style={{ height: "70%" }}></div>
              <div className="bar" style={{ height: "45%" }}></div>
              <div className="bar" style={{ height: "85%" }}></div>
              <div className="bar" style={{ height: "60%" }}></div>
              <div className="bar" style={{ height: "90%" }}></div>
              <div className="bar" style={{ height: "75%" }}></div>
              <div className="bar" style={{ height: "80%" }}></div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Product Categories Sales</h3>
          <div className="chart-placeholder">
            <div className="pie-chart">
              <div className="pie-segment" style={{ background: "#FF6B6B" }}></div>
              <div className="pie-segment" style={{ background: "#4ECDC4" }}></div>
              <div className="pie-segment" style={{ background: "#45B7D1" }}></div>
            </div>
            <div className="legend">
              <p><span style={{ background: "#FF6B6B" }}></span> Leather (40%)</p>
              <p><span style={{ background: "#4ECDC4" }}></span> Canvas (35%)</p>
              <p><span style={{ background: "#45B7D1" }}></span> Fabric (25%)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <div className="section-header">
          <h3>Recent Orders</h3>
          <a href="/admin/orders" className="view-all">View All Orders</a>
        </div>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order._id}>
                <td>{order.userId?.name || "Unknown"}</td>
                <td>{order.items && order.items.length > 0 ? order.items[0].productId?.name || "Product" : "N/A"} {order.items?.length > 1 && `(+${order.items.length - 1})`}</td>
                <td>${order.totalAmount}</td>
                <td>
                  <span className={`badge ${getStatusClass(order.status || "pending")}`}>
                    {order.status || "Pending"}
                  </span>
                </td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="action-buttons">
                  <button className="btn-small btn-view" title="View">
                    <FaEye />
                  </button>
                  <button className="btn-small btn-edit" title="Edit">
                    <FaEdit />
                  </button>
                  <button className="btn-small btn-delete" title="Delete">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
