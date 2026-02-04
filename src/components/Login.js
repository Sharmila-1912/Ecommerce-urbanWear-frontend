// src/components/Login.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // You can add actual authentication logic here
    // After login, navigate to home page
    navigate("/");
  };

  return (
    <div className="auth-bg signup-bg">
      <div className="auth-card">
        <h2>Login</h2>
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <button onClick={handleLogin}>Login</button>
        <p>
          Don’t have an account?{" "}
          <Link to="/signup" className="auth-link">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
