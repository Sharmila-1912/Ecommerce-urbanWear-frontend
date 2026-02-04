// src/components/Shop.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { CartWishlistContext } from "../context/CartWishlistContext";
import "../styles/Shop.css";

function Shop() {
  const { products } = useContext(CartWishlistContext);
  const navigate = useNavigate();

  const categories = [
    { name: "Men", className: "men" },
    { name: "Women", className: "women" },
    { name: "Babies", className: "babies" },
    { name: "Others", className: "others" }
  ];

  return (
    <div className="shop">
      <h2>Shop By Category</h2>
      <div className="categories">
        {categories.map(cat => (
          <button
            key={cat.name}
            onClick={() => navigate(`/shop/${cat.name}`)}
            className={`category-btn ${cat.className}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <h2>Featured Collection</h2>
      <div className="shop-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Shop;
