// src/components/CategoryProducts.js
import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { CartWishlistContext } from "../context/CartWishlistContext";
import "../styles/Shop.css";

function CategoryProducts() {
  const { category } = useParams();
  const { products } = useContext(CartWishlistContext);

  const filteredProducts = products.filter(p => p.category.toLowerCase() === category.toLowerCase());

  return (
    <div className="shop">
      <h2>{category} Collection</h2>
      <div style={{ margin: "10px 0" }}>
        <Link to="/shop" style={{ textDecoration: "none", color: "#111" }}>← Back to All Categories</Link>
      </div>

      <div className="shop-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => <ProductCard key={product.id} product={product} />)
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
}

export default CategoryProducts;
