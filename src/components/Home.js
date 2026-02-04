import React from "react";
import { FaShippingFast, FaLock, FaStar } from "react-icons/fa";
import "../styles/Home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Elevate Your Style</h1>
          <p>Premium fashion crafted for modern living</p>
          <button>Shop Collection</button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <FaShippingFast />
          <h3>Free Shipping</h3>
          <p>On all orders above ₹999</p>
        </div>

        <div className="feature-card">
          <FaLock />
          <h3>Secure Payments</h3>
          <p>100% safe & encrypted</p>
        </div>

        <div className="feature-card">
          <FaStar />
          <h3>Premium Quality</h3>
          <p>Handpicked fabrics & designs</p>
        </div>
      </section>

      {/* COLLECTION BANNER */}
      <section className="collection">
        <div className="collection-text">
          <h2>Seasonal Collection</h2>
          <p>
            Discover our latest arrivals inspired by global fashion trends.
          </p>
          <button>Explore Now</button>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <h2>What Our Customers Say</h2>
        <p>
          “UrbanWear delivers elegance and comfort like no other brand.
          Absolutely love the quality!”
        </p>
        <span>— Fashion Enthusiast</span>
      </section>
    </>
  );
}

export default Home;
