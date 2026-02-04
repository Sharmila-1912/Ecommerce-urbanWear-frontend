import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>UrbanWear</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>

      <div className="icons">
        <FaUser />
        <FaHeart />
        <FaShoppingCart />
      </div>
    </nav>
  );
}

export default Navbar;
