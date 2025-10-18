// import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaWarehouse } from "react-icons/fa";
import logo from "./components/Logo.jpg";
import {
  FaUserShield,
  FaBoxOpen,
  FaTshirt,
  FaHeadset,
  FaExclamationCircle,
  FaStar,
  FaShoppingCart,
  FaCreditCard,
  FaTruck,
  FaSignOutAlt,
} from "react-icons/fa";

function AdminNav() {
  return (
    <aside
      style={{
        width: 250,
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        boxSizing: "border-box",
        padding: "16px 14px",
        background:
          "linear-gradient(180deg, rgba(6,10,25,0.98) 0%, rgba(12,18,40,0.98) 100%)",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid rgba(99,102,241,0.25)",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
      }}
    >
      {/* custom scrollbar style */}
      <style>{`
        .custom-scrollbar {
          scrollbar-width: thin; /* Firefox */
          scrollbar-color: #3b82f6 rgba(0,0,0,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
          border-radius: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 6px;
          transition: background 0.3s;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #60a5fa;
        }
      `}</style>

      {/* Brand (always at top, centered) */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <img
          src={logo}
          alt="Hype Thread Logo"
          style={{
            display: "block",
            margin: "0 auto 8px",
            width: 120,
            filter: "drop-shadow(0 0 10px rgba(59,130,246,0.35))",
          }}
        />
        <h2
          style={{
            margin: 0,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: ".3px",
            color: "#E8ECFF",
            textShadow: "0 0 10px rgba(99,102,241,0.25)",
          }}
        >
          Admin Dashboard
        </h2>
      </div>

      {/* divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, rgba(99,102,241,0), rgba(99,102,241,0.4), rgba(99,102,241,0))",
          margin: "10px 2px 10px",
          opacity: 0.9,
        }}
      />

      {/* label */}
      <div
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: ".14em",
          color: "#9aa3b2",
          margin: "4px 6px 8px",
        }}
      >
        Navigation
      </div>

      {/* Nav list (scrollable area with custom scrollbar) */}
      <nav
        className="custom-scrollbar"
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: 4,
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            rowGap: 6,
          }}
          >
           <NavItem icon={<FaUserShield />} label="Admin Management" link="/admin-management" />
           <NavItem icon={<FaBoxOpen />} label="Product Catalog" link="/product-catalog" />
           <NavItem icon={<FaWarehouse />} label="Inventory Management" link="/Inventory" />
           <NavItem icon={<FaTshirt />} label="T-Shirt Customization" link="/tshirt-admin" />
      
           <NavItem icon={<FaExclamationCircle />} label="Complaint Handler" link="/admin/complaints" />
           <NavItem icon={<FaStar />} label="Review Management" link="/admin/reviews" />
           <NavItem icon={<FaShoppingCart />} label="Order Management" link="/order-management" />
       
           <NavItem icon={<FaTruck />} label="Supplier Management" link="/suppliers" />
        </ul>

      </nav>

      {/* Bottom Sign Out (always pinned at bottom) */}
      <div style={{ marginTop: "auto" }}>
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            width: "100%",
            padding: "8px 10px",
            color: "#ff6b66",
            textDecoration: "none",
            borderRadius: 8,
            border: "1px solid rgba(239,68,68,0.3)",
            background:
              "linear-gradient(180deg, rgba(24,24,27,0.55) 0%, rgba(39,39,42,0.55) 100%)",
            transition:
              "transform .15s ease, box-shadow .15s ease, background .15s ease",
            fontWeight: 700,
            letterSpacing: ".1px",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(239,68,68,0.25)";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.background =
              "linear-gradient(180deg, rgba(39,39,42,0.7) 0%, rgba(63,63,70,0.7) 100%)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.background =
              "linear-gradient(180deg, rgba(24,24,27,0.55) 0%, rgba(39,39,42,0.55) 100%)";
          }}
        >
          <FaSignOutAlt style={{ fontSize: 14 }} />
          <span style={{ fontSize: 13 }}>Sign out</span>
        </Link>
        <div
          style={{
            fontSize: 12,
            textAlign: "center",
            color: "#9ca3af",
            marginTop: 8,
          }}
        >
          © {new Date().getFullYear()} Hype Thread
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, link }) {
  const { pathname } = useLocation();
  const isActive = pathname === link;

  const base = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    textDecoration: "none",
    padding: "9px 10px",
    color: "#dbe2ee",
    fontWeight: 600,
    borderLeft: "3px solid transparent",
    borderRadius: 8,
    outline: "none",
    transition:
      "color .12s ease, background .12s ease, border-color .12s ease, transform .12s ease, box-shadow .12s ease",
  };

  const active = isActive
    ? {
        color: "#ffffff",
        background: "rgba(99,102,241,0.12)",
        borderLeft: "3px solid rgba(99,102,241,0.85)",
        boxShadow: "0 1px 0 rgba(2,6,23,0.3) inset",
      }
    : {};

  return (
    <li>
      <Link
        to={link}
        style={{ ...base, ...active }}
        onMouseOver={(e) => {
          e.currentTarget.style.color = "#ffffff";
          if (!isActive) {
            e.currentTarget.style.background = "rgba(99,102,241,0.09)";
            e.currentTarget.style.borderLeft =
              "3px solid rgba(99,102,241,0.55)";
          }
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.color = isActive ? "#ffffff" : "#dbe2ee";
          e.currentTarget.style.background = isActive
            ? "rgba(99,102,241,0.12)"
            : "transparent";
          e.currentTarget.style.borderLeft = isActive
            ? "3px solid rgba(99,102,241,0.85)"
            : "3px solid transparent";
        }}
        onFocus={(e) => {
          e.currentTarget.style.boxShadow =
            "0 0 0 2px rgba(99,102,241,0.35)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <span
          style={{
            fontSize: 16,
            width: 18,
            display: "inline-flex",
            justifyContent: "center",
            opacity: 0.95,
          }}
        >
          {icon}
        </span>
        <span style={{ fontSize: 14 }}>{label}</span>
      </Link>
    </li>
  );
}

export default AdminNav;
