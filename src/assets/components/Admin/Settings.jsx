import React, { useState } from "react";
import { FaCog, FaUser, FaShieldAlt, FaBell, FaPalette, FaSave, FaTimes } from "react-icons/fa";
import "./AdminStyles.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    // General Settings
    storeName: "BagHaven",
    storeEmail: "info@baghaven.com",
    storePhone: "+1 (555) 123-4567",
    storeLocation: "New York, USA",
    currency: "USD",
    timezone: "EST",

    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordExpiry: "90",

    // Notification Settings
    emailNotifications: true,
    orderNotifications: true,
    lowStockNotifications: true,
    customerNotifications: true,

    // Theme Settings
    theme: "light",
    primaryColor: "#007bff",
    accentColor: "#FF6B6B"
  });

  const [saved, setSaved] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSaveSettings = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <h1>Settings</h1>
        <p>Manage your store settings and preferences</p>
      </div>

      {saved && (
        <div className="success-message">
          <span>✓</span> Settings saved successfully!
        </div>
      )}

      <div className="settings-container">
        {/* Sidebar Navigation */}
        <div className="settings-sidebar">
          <button
            className={`settings-tab ${activeTab === "general" ? "active" : ""}`}
            onClick={() => setActiveTab("general")}
          >
            <FaCog /> General Settings
          </button>
          <button
            className={`settings-tab ${activeTab === "security" ? "active" : ""}`}
            onClick={() => setActiveTab("security")}
          >
            <FaShieldAlt /> Security
          </button>
          <button
            className={`settings-tab ${activeTab === "notifications" ? "active" : ""}`}
            onClick={() => setActiveTab("notifications")}
          >
            <FaBell /> Notifications
          </button>
          <button
            className={`settings-tab ${activeTab === "theme" ? "active" : ""}`}
            onClick={() => setActiveTab("theme")}
          >
            <FaPalette /> Appearance
          </button>
          <button
            className={`settings-tab ${activeTab === "account" ? "active" : ""}`}
            onClick={() => setActiveTab("account")}
          >
            <FaUser /> Account
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-content">
          {/* General Settings */}
          {activeTab === "general" && (
            <div className="settings-panel">
              <h2>General Settings</h2>
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Store Name</label>
                    <input
                      type="text"
                      name="storeName"
                      value={settings.storeName}
                      onChange={handleInputChange}
                      placeholder="Enter store name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Email</label>
                    <input
                      type="email"
                      name="storeEmail"
                      value={settings.storeEmail}
                      onChange={handleInputChange}
                      placeholder="Enter store email"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Store Phone</label>
                    <input
                      type="tel"
                      name="storePhone"
                      value={settings.storePhone}
                      onChange={handleInputChange}
                      placeholder="Enter store phone"
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Location</label>
                    <input
                      type="text"
                      name="storeLocation"
                      value={settings.storeLocation}
                      onChange={handleInputChange}
                      placeholder="Enter store location"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Currency</label>
                    <select name="currency" value={settings.currency} onChange={handleInputChange}>
                      <option value="USD">USD - United States Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Timezone</label>
                    <select name="timezone" value={settings.timezone} onChange={handleInputChange}>
                      <option value="EST">EST - Eastern Standard Time</option>
                      <option value="CST">CST - Central Standard Time</option>
                      <option value="MST">MST - Mountain Standard Time</option>
                      <option value="PST">PST - Pacific Standard Time</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === "security" && (
            <div className="settings-panel">
              <h2>Security Settings</h2>
              <form>
                <div className="setting-group">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="twoFactorAuth"
                        checked={settings.twoFactorAuth}
                        onChange={handleInputChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Session Timeout (minutes)</h4>
                      <p>Automatically log out after inactivity</p>
                    </div>
                    <input
                      type="number"
                      name="sessionTimeout"
                      value={settings.sessionTimeout}
                      onChange={handleInputChange}
                      className="input-short"
                    />
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Password Expiry (days)</h4>
                      <p>Force password change interval</p>
                    </div>
                    <input
                      type="number"
                      name="passwordExpiry"
                      value={settings.passwordExpiry}
                      onChange={handleInputChange}
                      className="input-short"
                    />
                  </div>
                </div>

                <div className="danger-zone">
                  <h4>Danger Zone</h4>
                  <button type="button" className="btn-danger">Change Admin Password</button>
                </div>
              </form>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === "notifications" && (
            <div className="settings-panel">
              <h2>Notification Preferences</h2>
              <form>
                <div className="setting-group">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Email Notifications</h4>
                      <p>Receive email notifications about orders and updates</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={settings.emailNotifications}
                        onChange={handleInputChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Order Notifications</h4>
                      <p>Get notified about new orders</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="orderNotifications"
                        checked={settings.orderNotifications}
                        onChange={handleInputChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Low Stock Alerts</h4>
                      <p>Notify when products are running out of stock</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="lowStockNotifications"
                        checked={settings.lowStockNotifications}
                        onChange={handleInputChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Customer Notifications</h4>
                      <p>Notify about new customer registrations</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="customerNotifications"
                        checked={settings.customerNotifications}
                        onChange={handleInputChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Theme Settings */}
          {activeTab === "theme" && (
            <div className="settings-panel">
              <h2>Appearance Settings</h2>
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Theme</label>
                    <select name="theme" value={settings.theme} onChange={handleInputChange}>
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto (System)</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Primary Color</label>
                    <div className="color-picker-wrapper">
                      <input
                        type="color"
                        name="primaryColor"
                        value={settings.primaryColor}
                        onChange={handleInputChange}
                        className="color-input"
                      />
                      <span className="color-value">{settings.primaryColor}</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Accent Color</label>
                    <div className="color-picker-wrapper">
                      <input
                        type="color"
                        name="accentColor"
                        value={settings.accentColor}
                        onChange={handleInputChange}
                        className="color-input"
                      />
                      <span className="color-value">{settings.accentColor}</span>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Account Settings */}
          {activeTab === "account" && (
            <div className="settings-panel">
              <h2>Account Settings</h2>
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Admin Username</label>
                    <input type="text" value="admin" disabled />
                  </div>
                  <div className="form-group">
                    <label>Admin Email</label>
                    <input type="email" value="admin@baghaven.com" disabled />
                  </div>
                </div>

                <div className="settings-actions">
                  <button type="button" className="btn-secondary">Change Email</button>
                  <button type="button" className="btn-secondary">Change Password</button>
                  <button type="button" className="btn-danger">Deactivate Account</button>
                </div>
              </form>
            </div>
          )}

          {/* Save Button */}
          <div className="settings-footer">
            <button type="button" className="btn-secondary">Cancel</button>
            <button type="button" className="btn-primary" onClick={handleSaveSettings}>
              <FaSave /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
