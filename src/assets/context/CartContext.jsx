import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('baghaven_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Wishlist state for Navbar Badge
    const [wishlistItems, setWishlistItems] = useState(() => {
        const savedWishlist = localStorage.getItem('baghaven_wishlist');
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    useEffect(() => {
        localStorage.setItem('baghaven_cart', JSON.stringify(cartItems));
        localStorage.setItem('baghaven_wishlist', JSON.stringify(wishlistItems));
    }, [cartItems, wishlistItems]);

    // Robust Update Quantity Logic
    const updateQuantity = (id, newQty) => {
        if (newQty < 1) return;
        setCartItems(prevItems =>
            prevItems.map(item => {
                const itemId = String(item._id || item.id);
                return itemId === String(id) ? { ...item, quantity: newQty } : item;
            })
        );
    };

    const removeItem = (id) => {
        setCartItems(prevItems => prevItems.filter(item => String(item._id || item.id) !== String(id)));
    };

    const addToWishlist = (product) => {
        setWishlistItems(prevItems => {
            const existingItem = prevItems.find(item => String(item._id || item.id) === String(product._id || product.id));
            if (existingItem) return prevItems; // Already in wishlist
            return [...prevItems, product];
        });
    };

    const removeFromWishlist = (id) => {
        setWishlistItems(prevItems => prevItems.filter(item => String(item._id || item.id) !== String(id)));
    };

    const addToCart = async (product, quantity = 1) => {
        const userId = localStorage.getItem("userId") || "user123";
        const API_BASE_URL = "http://localhost:5001";

        // 1. Update Local State (Optimistic)
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => 
                String(item._id || item.id) === String(product._id || product.id)
            );

            if (existingItem) {
                return prevItems.map(item =>
                    String(item._id || item.id) === String(product._id || product.id)
                        ? { ...item, quantity: item.quantity + (Number(quantity) || 1) }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity: (Number(quantity) || 1) }];
        });

        // 2. Sync with Backend
        try {
            await axios.post(`${API_BASE_URL}/add-to-cart`, {
                userId,
                productId: product._id || product.id,
                quantity: (Number(quantity) || 1)
            });
            console.log("Added to cart on server");
        } catch (error) {
            console.error("Failed to sync add-to-cart with server:", error);
        }
    };

    // Navbar Counts
    const cartCount = cartItems.reduce((total, item) => total + Number(item.quantity || 0), 0);
    const wishlistCount = wishlistItems.length;

    const cartTotal = cartItems.reduce((total, item) => {
        const product = item.productId || item;
        return total + (Number(product.price || 0) * Number(item.quantity || 0));
    }, 0);

    return (
        <CartContext.Provider value={{
            cartItems, setCartItems, updateQuantity, removeItem, addToCart,
            cartTotal, cartCount, wishlistCount, setWishlistItems, wishlistItems, addToWishlist, removeFromWishlist
        }}>
            {children}
        </CartContext.Provider>
    );
};