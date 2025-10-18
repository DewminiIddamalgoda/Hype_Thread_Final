import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import Header from "./components/Header";
import Footer from "./components/Footer"; 
import { FaTruck, FaStar, FaCheckCircle, FaGift } from "react-icons/fa";

import heroImg1 from "./components/Hero1.png";
import heroImg2 from "./components/Hero2.png";
import heroImg3 from "./components/Hero3.png";

import dressImg from "./components/FP1.JPG";
import shirtImg from "./components/FP3.JPG";
import shoesImg from "./components/FP2.JPG";
import pantImg from "./components/FP4.JPG";

import sw from "./components/CP3.JPG";
import sm from "./components/CP1.JPG";
import bs from "./components/CP2.JPG";
import sc from "./components/CP4.JPG";

import DisImg from "./components/Discount.JPG";

function Homepage() {
  const navigate = useNavigate();
  const titleRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (titleRef.current) observer.observe(titleRef.current);
  }, []);

  const products = [
    { id: 1, title: "Autumn Dress", path: "autumn-dress", price: 58, oldPrice: 85, sale: true, image: dressImg, stock: 12, description: "Premium autumn dress." },
    { id: 2, title: "Gray T-Shirt", path: "gray-shirt", price: 87, oldPrice: null, sale: false, image: shirtImg, stock: 8, description: "Premium gray shirt." },
    { id: 3, title: "White Shoe 07", path: "white-shoe", price: 32, oldPrice: 40, sale: true, image: shoesImg, stock: 0, description: "Stylish white shoes." },
    { id: 4, title: "Cargo Pant", path: "cargo-pant", price: 74, oldPrice: null, sale: false, image: pantImg, stock: 5, description: "Comfortable cargo pant." },
  ];
  
  const handleProductClick = (product) => {
    console.log("Product clicked:", product);
    console.log("Navigating to:", `/products/${product.path}`);
    navigate(`/products/${product.path}`);
  };

  const handleAddToCart = () => {
    console.log("Added to cart:", selectedProduct);
  };
  
  const handleBuyNow = () => {
    console.log("Buy now:", selectedProduct);
  };

  return (
    <>
      <Header />

      <div className="homepage-container">

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-slider">
            <div className="hero-slide"><img src={heroImg1} alt="Hero 1" /></div>
            <div className="hero-slide"><img src={heroImg2} alt="Hero 2" /></div>
            <div className="hero-slide"><img src={heroImg3} alt="Hero 3" /></div>
          </div>
          <div className="hero-overlay">
            <h1 ref={titleRef} className={`hero-title ${visible ? "show" : ""}`}>Welcome to Hype Thread</h1>
            <button className={`hero-btn ${visible ? "show" : ""}`} onClick={() => navigate("/products")}>Shop Now</button>
          </div>
        </section>

        {/* Customer Section */}
        <section className="customer-section">
          <div className="customer-card">
            <FaCheckCircle className="customer-icon" />
            <h4>Original Products</h4>
            <p>We guarantee authentic, high-quality products sourced directly from trusted brands.</p>
          </div>
          <div className="customer-card">
            <FaStar className="customer-icon" />
            <h4>Satisfaction Guarantee</h4>
            <p>Your happiness matters. Return or exchange easily if you're not fully satisfied.</p>
          </div>
          <div className="customer-card">
            <FaGift className="customer-icon" />
            <h4>New Arrivals Everyday</h4>
            <p>Stay ahead of trends with fresh styles added daily to our collection.</p>
          </div>
          <div className="customer-card">
            <FaTruck className="customer-icon" />
            <h4>Fast & Free Shipping</h4>
            <p>Enjoy quick, reliable delivery with free shipping on all qualifying orders.</p>
          </div>
        </section>

        {/* Curated Picks */}
        <section className="curated-section">
          <h2>Curated Picks</h2>
          <div className="curated-grid">
            <CategoryCard title="Best Seller" image={bs} />
            <CategoryCard title="Shop Men" image={sm} />
            <CategoryCard title="Shop Women" image={sw} />
            <CategoryCard title="Shop Casual" image={sc} />
          </div>
        </section>

        {/* Featured Products */}
        <section className="featured-section">
          <h2>Featured Products</h2>
          <div className="featured-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onSelect={() => handleProductClick(product)}
              />
            ))}
          </div>
        </section>

        {/* Selected Product Detail */}
        {selectedProduct && (
          <div className="product-detail-wrapper">
            <h2>{selectedProduct.title}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <p>{selectedProduct.description}</p>
            <p className="price">LKR {(selectedProduct.price * 330).toLocaleString()}</p>
            {selectedProduct.oldPrice && <p className="old-price">LKR {(selectedProduct.oldPrice * 330).toLocaleString()}</p>}
            <p>{selectedProduct.stock > 0 ? `${selectedProduct.stock} in stock` : "Out of stock"}</p>
            <div className="product-buttons">
              <button className="add-cart-btn" disabled={selectedProduct.stock === 0} onClick={handleAddToCart}>Add to Cart</button>
              <button className="buy-now-btn" disabled={selectedProduct.stock === 0} onClick={handleBuyNow}>Buy Now</button>
            </div>
          </div>
        )}

        {/* Offer Section */}
        <section className="offer-section">
          <div>
            <h3>30% off Collection 23/24 </h3>
            <h2>USE CODE: SALE30</h2>
            <button className="offer-btn">Grab it now</button>
          </div>
          <img src={DisImg} alt="Offer" className="offer-img" />
        </section>

        {/* Newsletter */}
        <section className="newsletter-section">
          <h3>Subscribe to our newsletter to get updates</h3>
          <p>Get 20% off your first order by subscribing now!</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}


// Product Card
function ProductCard({ title, price, oldPrice, sale, image, stock, onSelect }) {
  const lkrPrice = price * 330;
  const lkrOldPrice = oldPrice ? oldPrice * 330 : null;
  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <div className="product-card" onClick={onSelect} style={{ cursor: 'pointer' }}>
      {sale && <span className="sale-badge">SALE</span>}
      <div className="product-img">
        <img src={image} alt={title} />
      </div>
      <h4>{title}</h4>
      <div className="product-price">
        <p>LKR {lkrPrice.toLocaleString()}</p>
        {lkrOldPrice && <span className="old-price">LKR {lkrOldPrice.toLocaleString()}</span>}
        {sale && discount > 0 && <span className="discount-badge">-{discount}%</span>}
      </div>
      <p className={`stock-count ${stock === 0 ? "out-of-stock" : ""}`}>{stock > 0 ? `${stock} in stock` : "Out of stock"}</p>
    </div>
  );
}

// Category Card
function CategoryCard({ title, image }) {
  return (
    <div className="category-card">
      <img src={image} alt={title} className="category-img" />
      <div className="category-overlay"><h3>{title}</h3></div>
    </div>
  );
}

export default Homepage;
