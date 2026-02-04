import React, { useContext } from "react";
import { CartWishlistContext } from "../context/CartWishlistContext";
import "../styles/Wishlist.css";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useContext(CartWishlistContext);

  if (wishlist.length === 0) return <h2 style={{textAlign:'center', padding:'50px'}}>Your wishlist is empty!</h2>;

  return (
    <div className="wishlist-page">
      <h2>My Wishlist</h2>
      <div className="product-grid">
        {wishlist.map(p => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <div className="product-actions">
              <button onClick={() => addToCart(p)}>Add to Cart</button>
              <button onClick={() => removeFromWishlist(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
