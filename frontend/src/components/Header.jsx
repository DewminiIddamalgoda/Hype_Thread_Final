import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, ChevronDown, User, ShoppingCart, UserCog } from "lucide-react";
import "./header.css";
import logo from "./Logo.jpg"; // adjust the path to your logo

function Navbar_Dev() {
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    {name: "About Us", path: "/aboutUs"},
    { name: "CustomiztionTool", path: "/customizer" },
    { name: "FAQ", path: "/faqs" },
    { name: "Review", path: "/reviews" },
  ];

  return (
    <header className="navbar">
      <div className="container">
        {/* Left: Logo + Brand */}
        <div className="brand">
          <img src={logo} alt="Brand Logo" className="brand-logo" />
          <span className="brand-name">Hype Thread</span>
        </div>

        {/* Center: Search + Nav Links */}
        <div className="center">
          {/* Search Bar */}
          <div className="search-bar">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Nav Links */}
      <nav className="nav-links">
        {navItems.map((item, index) => (
          <a
            key={index}
            href={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
          >
            {item.name}
          </a>
        ))}
           
          </nav>
        </div>

        {/* Right: Profile + Cart */}
        <div className="right-icons">
          <a href="/login-choice" className="icon-btn" title="User Profile">
            <User className="icon" />
          </a>
          <a href="/cart" className="icon-btn cart" title="Shopping Cart">
            <ShoppingCart className="icon" />
            <span className="cart-badge">2</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar_Dev;
