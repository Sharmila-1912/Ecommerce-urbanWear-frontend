// src/components/ProductCard.js
import React, { useContext } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartWishlistContext } from "../context/CartWishlistContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToCart, addToWishlist, removeFromWishlist, cart, wishlist } = useContext(CartWishlistContext);

  const isInCart = cart.some(p => p.id === product.id);
  const isInWishlist = wishlist.some(p => p.id === product.id);

  return (
    <div className="product-card">
      <img src={product.img} alt={product.name} />
      <h4>{product.name}</h4>
      <p>₹{product.price}</p>
      <div className="product-actions">
        <button
          className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
          onClick={() => isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
          title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <FaHeart />
        </button>

        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
          title={isInCart ? "Already in Cart" : "Add to Cart"}
        >
          <FaShoppingCart />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
