import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { FaHeart, FaRegHeart, FaShareAlt, FaSearchPlus } from "react-icons/fa";
// Fallback images (if needed)
import bag1 from "../images/bag1.webp";

const ShopStyles = () => (
    <style>{`
        .product-card:hover .hover-actions {
            opacity: 1 !important;
            transform: translate(-50%, -50%) !important;
        }
        .action-circle {
            background-color: white !important;
            color: #555 !important;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
            position: relative;
            z-index: 10;
        }
        .action-circle:hover {
            background-color: #e85d75 !important;
            color: white !important;
            transform: translateY(-5px) scale(1.1) !important;
        }
        .action-circle.wishlisted {
            background-color: #e85d75 !important;
            color: white !important;
        }
        .action-circle.wishlisted:hover {
            background-color: #d14d64 !important;
        }
        .shop-add-to-cart-floating {
            background-color: white !important;
            color: black !important;
            font-weight: bold !important;
            box-shadow: 0 4px 15px rgba(0,0,0,0.15) !important;
            transition: all 0.4s ease !important;
        }
        .shop-add-to-cart-floating:hover {
            background-color: #e85d75 !important;
            color: white !important;
        }
        .product-card:hover .shop-add-to-cart-floating {
            bottom: 20px !important;
        }
    `}</style>
);



function Shop() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToCart, addToWishlist, removeFromWishlist, wishlistItems } = useCart();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeCategory, setActiveCategory] = useState("All");
    const [isVisible, setIsVisible] = useState(false);

    const API_BASE_URL = "http://localhost:5001";

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_BASE_URL}/products`);
            const result = response.data;
            if (result && result.success && Array.isArray(result.data)) {
                setProducts(result.data);
            } else {
                setError("Failed to load products");
            }
        } catch (err) {
            console.error("Error fetching products:", err);
            setError("Error connecting to server");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        setIsVisible(true);
        fetchProducts();
    }, []);

    // Handle category from URL parameter
    useEffect(() => {
        const categoryParam = searchParams.get('category');
        if (categoryParam) {
            setActiveCategory(categoryParam);
        } else {
            setActiveCategory("All");
        }
    }, [searchParams]);

    const handleProductClick = (product) => {
        const normalizedProduct = normalizeProduct(product);
        navigate(`/product/${product._id}`, { state: { product: normalizedProduct } });
    };

    const handleAddToCart = (product, e) => {
        e.stopPropagation(); // Prevent navigation when clicking card area
        const normalizedProduct = normalizeProduct(product);
        addToCart(normalizedProduct, 1);
        toast.success(`${product.name} added to cart!`);
    };

    const handleWishlist = (product, e) => {
        e.stopPropagation();

        const productId = product._id || product.id;
        const alreadyWishlisted = wishlistItems.some(
            (item) => String(item._id || item.id) === String(productId)
        );

        if (alreadyWishlisted) {
            removeFromWishlist(productId);
            toast.info(`Removed ${product.name} from wishlist!`);
        } else {
            const normalizedProduct = normalizeProduct(product);
            addToWishlist(normalizedProduct);
            toast.success(`Added ${product.name} to wishlist!`);
        }
    };

    const handleShare = (product, e) => {
        e.stopPropagation();
        if (navigator.share) {
            navigator.share({
                title: product.name,
                text: `Check out this ${product.name} on BagHaven!`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            // Basic fallback for browsers without navigator.share
            const shareUrl = window.location.href;
            if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                navigator.clipboard.writeText(shareUrl).then(() => {
                    toast.success(`Link for ${product.name} copied!`);
                }).catch(() => {
                    toast.info(`Copy this link to share: ${shareUrl}`);
                });
            } else {
                toast.info(`Copy this link to share: ${shareUrl}`);
            }
        }
    };

    const isWishlisted = (product) => {
        const productId = product._id || product.id;
        return wishlistItems.some((item) => String(item._id || item.id) === String(productId));
    };

    const handleZoom = (product, e) => {
        e.stopPropagation();
        handleProductClick(product);
    };

    const normalizeProduct = (p) => {
        const finalImages = Array.isArray(p.images) && p.images.length > 0
            ? p.images.map(img => img.startsWith('http') ? img : `${API_BASE_URL}/uploads/${img}`)
            : [p.image ? `${API_BASE_URL}/uploads/${p.image}` : bag1];

        return {
            ...p,
            id: p._id,
            price: Number(p.price),
            images: finalImages,
            img: finalImages[0] // Fallback for components expecting 'img'
        };
    };

    // Read ?q= from URL (from Navbar search)
    const urlQuery = searchParams.get('q') || "";

    const displayProducts = products
        .filter(p => {
            if (activeCategory !== "All") {
                const productCat = (p.category || "").toLowerCase();
                const productName = (p.name || "").toLowerCase();
                const activeCat = activeCategory.toLowerCase();

                // Relaxed word-based matching: match if any word from activeCat appears in name or category
                const filterWords = activeCat.split(/\s+/).map(w => w.replace(/s$/, '').toLowerCase()).filter(w => w.length > 2);
                const searchableText = `${productName} ${productCat}`.toLowerCase();

                const isMatch = filterWords.length > 0
                    ? filterWords.some(word => searchableText.includes(word))
                    : searchableText.includes(activeCat.replace(/s$/, ''));

                if (!isMatch) return false;
            }
            if (urlQuery.trim()) {
                const q = urlQuery.toLowerCase();
                if (
                    !p.name?.toLowerCase().includes(q) &&
                    !p.category?.toLowerCase().includes(q) &&
                    !p.description?.toLowerCase().includes(q)
                ) return false;
            }
            return true;
        });

    if (loading) return <main className="shop-page fade-in"><div className="text-center py-5">Loading Products...</div></main>;
    if (error) return <main className="shop-page fade-in"><div className="text-center py-5">{error}</div></main>;

    return (
        <main className={`shop-page ${isVisible ? 'fade-in' : ''}`}>
            <ShopStyles />
            <header className="shop-header">
                <h1 className="shop-title">Shop Women's Bags</h1>
            </header>

            <section className="shop-content-container">
                <div className="filter-bar">
                    <button
                        className={`filter-btn ${activeCategory === "All" ? 'active' : ''}`}
                        onClick={() => {
                            setActiveCategory("All");
                            setSearchParams({});
                        }}
                    >
                        All
                    </button>
                    <div className="dropdown">
                        <select
                            onChange={(e) => {
                                setActiveCategory(e.target.value);
                                if (e.target.value === "All") {
                                    setSearchParams({});
                                } else {
                                    setSearchParams({ category: e.target.value });
                                }
                            }}
                            value={activeCategory}
                        >
                            <option value="All">Category</option>
                            <option value="Handbags">Handbags</option>
                            <option value="Totes">Totes</option>
                            <option value="Crossbody">Crossbody</option>
                            <option value="Clutches">Clutches</option>
                            <option value="Backpacks">Backpacks</option>
                            <option value="Wallets">Wallets</option>
                            <option value="Satchels">Satchels</option>
                            <option value="Leather">Leather</option>
                            <option value="Canvas">Canvas</option>
                            <option value="Travel">Travel</option>
                        </select>
                    </div>
                    <div className="dropdown">
                        <select>
                            <option>Price Range</option>
                            <option>$0 - $50</option>
                            <option>$50 - $100</option>
                            <option>$100 - $200</option>
                        </select>
                    </div>
                    <div className="dropdown">
                        <select>
                            <option>Sort By</option>
                            <option>Latest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Navbar search result banner */}
                {urlQuery && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px', marginBottom: '8px' }}>
                        <p style={{ margin: 0, color: '#888', fontSize: '14px' }}>
                            {displayProducts.length > 0
                                ? <>{displayProducts.length} result{displayProducts.length > 1 ? 's' : ''} for <b style={{ color: '#e85d75' }}>'{urlQuery}'</b></>
                                : <>No results found for <b style={{ color: '#e85d75' }}>'{urlQuery}'</b></>}
                        </p>
                        <button
                            onClick={() => setSearchParams({})}
                            style={{ background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '20px', padding: '4px 14px', fontSize: '12px', cursor: 'pointer', color: '#555' }}
                        >
                            ✕ Clear Search
                        </button>
                    </div>
                )}

                {/* Category result banner if empty */}
                {activeCategory !== "All" && displayProducts.length === 0 && (
                    <div className="no-products-message" style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <h2 style={{ color: '#333' }}>No Products Found</h2>
                        <p style={{ color: '#666' }}>We couldn't find any products in the <b style={{ color: '#e85d75' }}>"{activeCategory}"</b> category.</p>
                        <button
                            onClick={() => {
                                setActiveCategory("All");
                                setSearchParams({});
                            }}
                            style={{ marginTop: '20px', backgroundColor: '#e85d75', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}
                        >
                            Show All Products
                        </button>
                    </div>
                )}

                <div className="product-grid">
                    {displayProducts.map((product, index) => (
                        <div
                            className="product-card-new"
                            key={product._id}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="card-image-area" onClick={() => handleProductClick(product)} style={{ cursor: 'pointer' }}>
                                <img
                                    src={product.images && product.images[0] ? `${API_BASE_URL}/uploads/${product.images[0]}` : (product.image ? `${API_BASE_URL}/uploads/${product.image}` : bag1)}
                                    alt={product.name}
                                    onError={(e) => e.target.src = bag1}
                                />
                                <div className="hover-actions-new">
                                    <button
                                        className="action-circle"
                                        title={isWishlisted(product) ? "Remove from wishlist" : "Wishlist"}
                                        onClick={(e) => handleWishlist(product, e)}
                                        style={isWishlisted(product) ? { backgroundColor: '#e85d75', color: 'white' } : {}}
                                    >
                                        {isWishlisted(product) ? <FaHeart /> : <FaRegHeart />}
                                    </button>
                                    <button className="action-circle" title="Quick Share" onClick={(e) => handleShare(product, e)}>
                                        <FaShareAlt />
                                    </button>
                                    <button className="action-circle" title="View Detail" onClick={(e) => handleZoom(product, e)}>
                                        <FaSearchPlus />
                                    </button>
                                </div>
                                <button className="add-to-cart-floating" onClick={(e) => handleAddToCart(product, e)}>
                                    ADD TO CART
                                </button>
                            </div>
                            <div className="card-info">
                                <h3 onClick={() => handleProductClick(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
                                <p className="price">${Number(product.price).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Shop;
