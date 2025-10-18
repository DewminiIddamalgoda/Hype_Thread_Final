import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  ChevronDown,
  Package,
  Truck,
  Calendar,
  DollarSign,
  Star,
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./ProductTemplate.css"; // keep CSS separate


function ProductTemplate({
  title,
  price,
  description,
  stock,
  image,
  category,
  rating,        // ⭐ overall rating
  totalReviews,  // 📊 review count
  reviews = [],  // 📝 individual reviews array
  recommendedProducts = [] // 🔗 recommendations
}) {
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState("S");
  const [selectedColor, setSelectedColor] = useState(0);
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(true);
  const [isShippingOpen, setIsShippingOpen] = useState(true);

  const sizes = ["S", "M", "L", "XL", "XXL"];
  const colors = [
    { name: "Burgundy", hex: "#6B2C3E", gradient: "linear-gradient(135deg, #7B3A4B, #5C1F33, #8C2F45)" },
    { name: "Navy", hex: "#1E3A5F", gradient: "linear-gradient(135deg, #2A4B77, #162A45, #34568B)" },
    { name: "Forest Green", hex: "#2D5016", gradient: "linear-gradient(135deg, #3A6A1E, #1F3A0F, #4C7C22)" },
    { name: "Black", hex: "#000000", gradient: "linear-gradient(135deg, #333333, #000000, #555555)" },
    { name: "Gray", hex: "#6B7280", gradient: "linear-gradient(135deg, #8A8F97, #52565C, #A0A3A7)" },
  ];

  {colors.map((color) => (
    <button
      key={color.name}
      className={`color-btn ${selectedColor === color.name ? "selected" : ""}`}
      style={{
        background: color.gradient,
        animation: "gradientShift 3s ease infinite",
      }}
      onClick={() => setSelectedColor(color.name)}
    />
  ))}
  
  const [isWishlisted, setIsWishlisted] = useState(false);
  const toggleWishlist = () => setIsWishlisted(!isWishlisted);


  const handleAddToCart = () => {
    console.log(`${title} added to cart`);
  };

  const handleBuyNow = () => {
    console.log(`Buying ${title}`);
  };

  return (
    <>
      <Header />
      <div className="product-container">
        <div className="product-inner">
          <div className="product-grid">
            {/* Images */}
            <div className="images-section">
              <div className="main-image">
                <img src={image} alt={title} />
              </div>
            </div>

            {/* Details */}
            <div className="details-section">
              {category && <p className="category">{category}</p>}
              <h1 className="title">{title}</h1>
              <p className="price">LKR {(price * 330).toLocaleString()}</p>
              <p className="stock">
                {stock > 0 ? `${stock} in stock` : "Out of stock"}
              </p>

              {/* Colors */}
              <div className="color-selection">
                <label>Select Color</label>
                <div className="color-buttons">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(index)}
                      className={`color-btn ${
                        selectedColor === index ? "selected" : ""
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    ></button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="size-selection">
                <label>Select Size</label>
                <div className="size-buttons">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`size-btn ${
                        selectedSize === size ? "selected" : ""
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button
                  className="add-cart"
                  disabled={stock === 0}
                  onClick={handleAddToCart}
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>

                <button
                  className="buy-now"
                  disabled={stock === 0}
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>

                {/* Wishlist button */}
                <button className="wishlist" onClick={toggleWishlist}>
                  <Heart size={20} className={isWishlisted ? "wishlisted" : ""} />
                </button>
              </div>

              {/* Description */}
              <div className="description-section">
                <button
                  onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
                >
                  <h3>Description & Fit</h3>
                  <ChevronDown
                    className={isDescriptionOpen ? "rotate" : ""}
                    size={20}
                  />
                </button>
                {isDescriptionOpen && <p>{description}</p>}
              </div>

              {/* Shipping */}
              <div className="shipping-section">
                <button onClick={() => setIsShippingOpen(!isShippingOpen)}>
                  <h3>Shipping</h3>
                  <ChevronDown
                    className={isShippingOpen ? "rotate" : ""}
                    size={20}
                  />
                </button>
                {isShippingOpen && (
                  <div className="shipping-grid">
                    <div className="shipping-item">
                      <DollarSign size={20} />
                      <div>
                        <p>Discount</p>
                        <p>Dec 50%</p>
                      </div>
                    </div>
                    <div className="shipping-item">
                      <Package size={20} />
                      <div>
                        <p>Package</p>
                        <p>Regular Package</p>
                      </div>
                    </div>
                    <div className="shipping-item">
                      <Truck size={20} />
                      <div>
                        <p>Delivery Time</p>
                        <p>3-4 Working Days</p>
                      </div>
                    </div>
                    <div className="shipping-item">
                      <Calendar size={20} />
                      <div>
                        <p>Estimated Arrival</p>
                        <p>10 - 12 October 2024</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Ratings & Reviews */}
          <div className="ratings-reviews">
            <h2>Rating & Reviews</h2>
            <div className="rating-summary">
              <span className="big-rating">{rating}</span>
              <span>/5</span>
              <p>({totalReviews} Reviews)</p>
            </div>

            {reviews.map((review, idx) => (
              <div key={idx} className="review-item">
                <div className="review-header">
                  <strong>{review.reviewer}</strong>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="review-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      fill={star <= Math.round(review.rating) ? "gold" : "none"}
                      stroke="gold"
                    />
                  ))}
                </div>
                <p className="review-text">"{review.comment}"</p>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          {recommendedProducts.length > 0 && (
            <div className="recommendations">
              <h2>You might also like</h2>
              <div className="recommend-grid">
                {recommendedProducts.map((product) => (
                  <div key={product.id} className="recommend-card">
                    <img src={product.image} alt={product.name} />
                    {product.category && (
                      <p className="category">{product.category}</p>
                    )}
                    <h4>{product.name}</h4>
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          fill={
                            star <= Math.round(product.rating) ? "gold" : "none"
                          }
                          stroke="gold"
                        />
                      ))}
                    </div>
                    <p className="price">
                      ${product.price}
                      {product.oldPrice && (
                        <>
                          {" "}
                          <span className="old-price">${product.oldPrice}</span>
                          <span className="discount">{product.discount}</span>
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductTemplate;
