import React, { useContext, useState } from "react";
import { CartWishlistContext } from "../context/CartWishlistContext";
import "../styles/Cart.css";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartWishlistContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Generate random order ID
    const newOrderId = "ORD" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);

    // Clear cart
    clearCart();

    // Show modal
    setOrderPlaced(true);
  };

  const closeModal = () => {
    setOrderPlaced(false);
  };

  if (cart.length === 0 && !orderPlaced)
    return (
      <h2 style={{ textAlign: "center", padding: "50px" }}>
        Your cart is empty!
      </h2>
    );

  return (
    <div className="cart-page">
      <h2>My Cart</h2>
      <div className="cart-grid">
        {cart.map((item) => (
          <div key={item.id} className="cart-card">
            <img src={item.img} alt={item.name} />
            <div className="cart-details">
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <h3>Total: ₹{totalPrice}</h3>
        <button className="checkout-btn" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>

      {/* Modal for order confirmation */}
      {orderPlaced && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>🎉 Order Placed!</h2>
            <p>Your order has been successfully placed.</p>
            <p>
              <strong>Order ID:</strong> {orderId}
            </p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
