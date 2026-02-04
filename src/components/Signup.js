// src/components/Signup.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    // You can add actual signup logic here
    // After signup, navigate to login page
    navigate("/login");
  };

  return (
    <div className="auth-bg signup-bg">
      <div className="auth-card">
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email Address" />
        <input type="tel" placeholder="Mobile Number" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button onClick={handleSignup}>Sign Up</button>

        <p>
          Already have an account?{" "}
          <Link to="/login" className="auth-link">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
