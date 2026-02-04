// // src/components/Header.js
// import React, { useContext } from "react";
// import { NavLink } from "react-router-dom";
// import {
//   FaShoppingBag,
//   FaHome,
//   FaStore,
//   FaHeart,
//   FaShoppingCart,
//   FaUser
// } from "react-icons/fa";
// import "../styles/Header.css";
// import { CartWishlistContext } from "../context/CartWishlistContext";

// function Header() {
//   const { cart, wishlist } = useContext(CartWishlistContext);

//   return (
//     <header className="header">
//       {/* LOGO */}
//       <div className="logo">
//         <FaShoppingBag className="logo-icon" />
//         <span className="logo-text">UrbanWear</span>
//       </div>

//       {/* NAVIGATION */}
//       <nav className="nav">
//         <NavLink to="/" title="Home">
//           <FaHome />
//         </NavLink>

//         <NavLink to="/shop" title="Shop">
//           <FaStore />
//         </NavLink>

//         <NavLink to="/wishlist" title="Wishlist" className="wishlist">
//           <FaHeart />
//           {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
//         </NavLink>

//         <NavLink to="/cart" title="Cart" className="cart">
//           <FaShoppingCart />
//           {cart.length > 0 && <span className="badge">{cart.length}</span>}
//         </NavLink>

//         <NavLink to="/login" title="Account">
//           <FaUser />
//         </NavLink>
//       </nav>
//     </header>
//   );
// }

// export default Header;


// src/components/Header.js
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  FaShoppingBag,
  FaHome,
  FaStore,
  FaHeart,
  FaShoppingCart,
  FaUser
} from "react-icons/fa";
import "../styles/Header.css";
import { CartWishlistContext } from "../context/CartWishlistContext";

function Header() {
  const { cart, wishlist } = useContext(CartWishlistContext);

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo">
        <FaShoppingBag className="logo-icon" />
        <span className="logo-text">UrbanWear</span>
      </div>

      {/* NAVIGATION */}
      <nav className="nav">
        <NavLink to="/" title="Home">
          <FaHome />
        </NavLink>

        <NavLink to="/shop" title="Shop">
          <FaStore />
        </NavLink>

        <NavLink to="/wishlist" title="Wishlist" className="icon-wrapper">
          <FaHeart />
          {wishlist.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
        </NavLink>

        <NavLink to="/cart" title="Cart" className="icon-wrapper">
          <FaShoppingCart />
          {cart.length > 0 && <span className="icon-badge">{cart.length}</span>}
        </NavLink>

        <NavLink to="/login" title="Account">
          <FaUser />
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
