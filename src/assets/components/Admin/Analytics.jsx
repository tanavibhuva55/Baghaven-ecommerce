import React, { useState } from "react";
import { FaCalendarAlt, FaDownload, FaChartLine, FaUsers, FaShoppingCart, FaDollarSign } from "react-icons/fa";
import { toast } from "react-toastify";
import "./AdminStyles.css";

function Analytics() {
  const [dateRange, setDateRange] = useState("month");

  const analyticsData = {
    totalRevenue: "$256,430",
    totalOrders: 1250,
    averageOrderValue: "$205",
    totalCustomers: 892,
    conversionRate: "3.4%",
    cartAbandonmentRate: "28%"
  };

  const topProducts = [
    { rank: 1, name: "Leather Messenger Bag", sales: 342, revenue: "$51,300" },
    { rank: 2, name: "Canvas Backpack", sales: 278, revenue: "$24,742" },
    { rank: 3, name: "Travel Duffel Bag", sales: 195, revenue: "$48,750" },
    { rank: 4, name: "Crossbody Bag", sales: 156, revenue: "$18,720" },
    { rank: 5, name: "Weekend Bag", sales: 134, revenue: "$26,800" }
  ];

  const customerMetrics = [
    { metric: "New Customers", value: "234", change: "+12%" },
    { metric: "Returning Customers", value: "658", change: "+18%" },
    { metric: "Customer Lifetime Value", value: "$287", change: "+8%" },
    { metric: "Customer Retention Rate", value: "67%", change: "+5%" }
  ];

  const monthlyData = [
    { month: "Jan", revenue: 15000, orders: 120 },
    { month: "Feb", revenue: 18000, orders: 145 },
    { month: "Mar", revenue: 22000, orders: 178 },
    { month: "Apr", revenue: 19000, orders: 155 },
    { month: "May", revenue: 25000, orders: 195 },
    { month: "Jun", revenue: 28000, orders: 220 },
  ];

  const handleExport = () => {
    toast.info("Exporting analytics report...");
  };

  return (
    <div className="analytics-section">
      <div className="section-header">
        <h1>Analytics & Reports</h1>
        <div className="header-controls">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="date-filter"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button className="btn-primary" onClick={handleExport}>
            <FaDownload /> Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: "#FF6B6B" }}>
            <FaDollarSign />
          </div>
          <div className="metric-content">
            <h4>Total Revenue</h4>
            <p className="metric-value">{analyticsData.totalRevenue}</p>
            <p className="metric-change positive">↑ 12% from last period</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: "#4ECDC4" }}>
            <FaShoppingCart />
          </div>
          <div className="metric-content">
            <h4>Total Orders</h4>
            <p className="metric-value">{analyticsData.totalOrders}</p>
            <p className="metric-change positive">↑ 8% from last period</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: "#45B7D1" }}>
            <FaUsers />
          </div>
          <div className="metric-content">
            <h4>Total Customers</h4>
            <p className="metric-value">{analyticsData.totalCustomers}</p>
            <p className="metric-change positive">↑ 15% from last period</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: "#FFA502" }}>
            <FaChartLine />
          </div>
          <div className="metric-content">
            <h4>Conversion Rate</h4>
            <p className="metric-value">{analyticsData.conversionRate}</p>
            <p className="metric-change positive">↑ 0.5% from last period</p>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="chart-section">
        <h3>Revenue & Orders Timeline</h3>
        <div className="chart-container">
          <div className="chart-wrapper">
            <div className="line-chart">
              {monthlyData.map((data, index) => (
                <div key={index} className="chart-bar-group">
                  <div className="bar-wrapper">
                    <div className="bar revenue" style={{ height: `${(data.revenue / 30000) * 100}%` }}>
                      {Math.round(data.revenue / 1000)}k
                    </div>
                  </div>
                  <span className="month-label">{data.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="analytics-row">
        <div className="analytics-card">
          <h3>Top Selling Products</h3>
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Product Name</th>
                <th>Sales Count</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.rank}>
                  <td className="rank">{product.rank}</td>
                  <td>{product.name}</td>
                  <td className="sales-count">{product.sales}</td>
                  <td className="revenue">{product.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Customer Metrics */}
        <div className="analytics-card">
          <h3>Customer Metrics</h3>
          <div className="metrics-list">
            {customerMetrics.map((item, index) => (
              <div key={index} className="metric-item">
                <div className="metric-info">
                  <p className="metric-label">{item.metric}</p>
                  <p className="metric-value-text">{item.value}</p>
                </div>
                <p className="metric-growth">{item.change}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="additional-metrics">
        <div className="metrics-box">
          <h4>Average Order Value</h4>
          <p className="big-value">{analyticsData.averageOrderValue}</p>
        </div>
        <div className="metrics-box">
          <h4>Cart Abandonment Rate</h4>
          <p className="big-value">{analyticsData.cartAbandonmentRate}</p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
