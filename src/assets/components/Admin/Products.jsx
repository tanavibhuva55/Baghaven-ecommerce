import React, { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaTimes } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import "./AdminStyles.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = "http://localhost:5001";

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    rating: "5",
    color: "",
    stock: "",
    status: "In Stock",
  });

  // const fetchProducts = async () => {
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/products`);
  //     const result = await response.json();
  //     if (result.success && Array.isArray(result.data)) {
  //       setProducts(result.data);
  //     } else {
  //       setProducts([]);
  //     }
  //   } catch (error) {
  //     console.error("Fetch error:", error);
  //   }
  // };
  // fetchProducts function ke andar result handle karne ka tarika badlein
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      const result = response.data;

      if (result && result.success && Array.isArray(result.data)) {
        // Relaxed filter: show products with 'bag' in name OR category
        const filtered = result.data.filter(product => {
          const name = (product.name || "").toLowerCase();
          const category = (product.category || "").toLowerCase();
          return name.includes("bag") || category.includes("bag") || category.includes("leather") || category.includes("canvas") || category.includes("travel");
        });

        setProducts(filtered);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // add product//

  const handleAddProduct = () => {
    setIsEditing(false);
    setFormData({ name: "", category: "", price: "", rating: "5", color: "", stock: "", status: "In Stock" });
    setSelectedFiles([]);
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    // Frontend validation to ensure added products are bags
    if (!formData.name.toLowerCase().includes("bag")) {
      alert("Product name must include the word 'bag' (e.g., 'Leather Bag').");
      return;
    }

    // Backend Validation: Add ke waqt exactly 3 images
    if (!isEditing && selectedFiles.length !== 3) {
      alert("Please select exactly 3 images to add a new product.");
      return;
    }
    // Update ke waqt agar images change kar rahe ho toh exactly 3
    if (isEditing && selectedFiles.length > 0 && selectedFiles.length !== 3) {
      alert("If updating images, please select exactly 3.");
      return;
    }

    setLoading(true);
    const data = new FormData();

    // Sabhi fields append kar rahe hain
    data.append("name", formData.name);
    data.append("price", formData.price); // Backend ensures Number()
    data.append("rating", formData.rating);
    data.append("category", formData.category);
    data.append("color", formData.color);
    data.append("stock", formData.stock);
    data.append("status", formData.status);

    if (selectedFiles.length > 0) {
      selectedFiles.forEach((file) => {
        data.append("images", file); // Field name 'images' backend se match kar raha hai
      });
    }

    try {
      const url = isEditing
        ? `${API_BASE_URL}/update-product/${formData._id}`
        : `${API_BASE_URL}/add-product`;

      const response = await axios({
        method: isEditing ? "PUT" : "POST",
        url: url,
        data: data,
        headers: {
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true,
      });

      const result = response.data;

      if (response.status === 200 || response.status === 201) {
        alert(isEditing ? "Product updated!" : "Product added successfully!");
        setShowModal(false);
        fetchProducts();
      } else {
        alert(result && result.message ? result.message : "Error: Session expired or Invalid Data");
      }
    } catch (error) {
      console.log(error.response)
      console.error("Submission error:", error);
      let errorMsg = "Network error, please try again.";
      if (error.response && error.response.data && error.response.data.message) {
        errorMsg = error.response.data.message;
      }
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // 
  const handleDeleteProduct = async (id) => {
    // 1. Confirm karein ki ID sahi hai
    if (!id) {
      alert("Product ID is missing!");
      return;
    }

    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await axios.delete(`${API_BASE_URL}/delete-product/${id}`, {
          withCredentials: true,
        });

        const result = response.data;

        if (response.status === 200) {
          alert("Product deleted successfully!");
          fetchProducts();
        } else {
          alert(result && result.message ? `Error: ${result.message}` : "Delete failed");
        }
      } catch (error) {
        console.error("Delete request error:", error);
        let errorMsg = "Network error, could not reach the server.";
        if (error.response && error.response.data && error.response.data.message) {
          errorMsg = error.response.data.message;
        }
        alert(errorMsg);
      }
    }
  };

  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-section">
      <div className="section-header">
        <h1>Product Management</h1>
        <button className="btn-primary" onClick={handleAddProduct}>
          <FaPlus /> Add New Product
        </button>
      </div>

      <div className="search-bar">
        <FaSearch />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <img
                    src={product.images && product.images[0] ? `${API_BASE_URL}/uploads/${product.images[0]}` : 'https://via.placeholder.com/40'}
                    alt="product"
                    width="40"
                    height="40"
                    style={{ borderRadius: '5px', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/40'; }}
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={`status-badge ${product.status === "Out of Stock" ? "status-red" : "status-green"}`}>
                    {product.status || "In Stock"}
                  </span>
                </td>
                <td className="action-buttons">
                  <button className="btn-small btn-edit" title="Edit" onClick={() => {
                    setIsEditing(true);
                    setFormData({ ...product }); // ID yahan set ho rahi hai
                    setSelectedFiles([]);
                    setShowModal(true);
                  }}>
                    <FaEdit />
                  </button>
                  <button className="btn-small btn-delete" title="Delete" onClick={() => handleDeleteProduct(product._id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>
              <button className="close-modal-btn" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveProduct}>
              <div className="admin-form-body">
                <div className="form-group full-width">
                  <label>Product Name</label>
                  <input name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange} required>
                      <option value="">Select Category</option>
                      <option value="Leather">Leather</option>
                      <option value="Canvas">Canvas</option>
                      <option value="Travel">Travel</option>
                      <option value="Handbags">Handbags</option>
                      <option value="Totes">Totes</option>
                      <option value="Clutches">Clutches</option>
                      <option value="Crossbody">Crossbody</option>
                      <option value="Backpacks">Backpacks</option>
                      {/* <option value="Wallets">Wallets</option>   */}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input name="color" value={formData.color} onChange={handleInputChange} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price ($)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity</label>
                    <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Rating (1-5)</label>
                    <input type="number" max="5" min="1" name="rating" value={formData.rating} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleInputChange}>
                      <option value="In Stock">In Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Product Images {isEditing ? "(Optional, Select 3 to replace)" : "(Select exactly 3)"}</label>
                  <div className="file-upload-box">
                    <input type="file" multiple onChange={handleFileChange} accept="image/*" id="file-upload" hidden />
                    <label htmlFor="file-upload" className="file-upload-label">
                      {selectedFiles.length > 0 ? `✅ ${selectedFiles.length} Files Selected` : "📸 Click to upload"}
                    </label>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-save" disabled={loading}>
                  {loading ? "Processing..." : isEditing ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;