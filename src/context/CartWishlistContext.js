// src/context/CartWishlistContext.js
import React, { createContext, useState } from "react";

export const CartWishlistContext = createContext();

export function CartWishlistProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [products] = useState([
    // MEN
    { id: 1, name: "Men Denim Jacket", price: 1799, img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47", category: "Men" },
    { id: 2, name: "Men Casual Shirt", price: 999, img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43", category: "Men" },
    { id: 3, name: "Men Hoodie", price: 1299, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c", category: "Men" },

    // WOMEN
    { id: 4, name: "Women Summer Dress", price: 1799, img: "https://images.unsplash.com/photo-1600180758895-903f0d94d68a", category: "Women" },
    { id: 5, name: "Women Kurti", price: 1299, img: "https://images.unsplash.com/photo-1602810319284-4cf6b8e19841", category: "Women" },

    // BABIES
    { id: 6, name: "Baby Romper", price: 799, img: "https://images.unsplash.com/photo-1564694202779-bc908c327862", category: "Babies" },
    { id: 7, name: "Baby Dress", price: 899, img: "https://images.unsplash.com/photo-1597588374465-f31d2de0dcd3", category: "Babies" },

    // OTHERS
    { id: 8, name: "Cap", price: 499, img: "https://images.unsplash.com/photo-1520975916090-3105956dac38", category: "Others" },
    { id: 9, name: "Belt", price: 399, img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e", category: "Others" }
  ]);

  // -------- CART ----------
  const addToCart = (product) => {
    if (!cart.find(p => p.id === product.id)) {
      setCart([...cart, product]);
    }
    // Remove from wishlist automatically
    removeFromWishlist(product.id);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(p => p.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // -------- WISHLIST ----------
  const addToWishlist = (product) => {
    if (!wishlist.find(p => p.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(p => p.id !== id));
  };

  return (
    <CartWishlistContext.Provider value={{
      products,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist
    }}>
      {children}
    </CartWishlistContext.Provider>
  );
}
