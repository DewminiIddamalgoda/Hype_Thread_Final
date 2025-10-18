

import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../pictures/logo.png";

export default function LoginChoice() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f172a, #1e293b, #111827)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        fontFamily: "Inter, sans-serif",
        padding: 20,
      }}
    >
      {/* Logo */}
      <img
        src={logo}
        alt="Hype Thread Logo"
        style={{
          width: 140,
          marginBottom: 20,
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.6))",
        }}
      />

      {/* Title + Subtitle */}
      <h1
        style={{
          marginBottom: 8,
          fontSize: 32,
          fontWeight: 800,
          textAlign: "center",
          color:"white"
        }}
      >
        Welcome to Hype Thread
      </h1>
      <p
        style={{
          marginBottom: 40,
          fontSize: 16,
          opacity: 0.85,
          textAlign: "center",
        }}
      >
        Choose your portal to get started
      </p>

      {/* Glassmorphism Login Card */}
      <div
        style={{
          display: "grid",
          gap: 18,
          width: 280,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 16,
          padding: "30px 26px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* ✅ User login first */}
        <LoginButton
          label="👤 User Login"
          onClick={() => navigate("/userlogin")}
          color="#10b981"
        />
        <LoginButton
          label="👨‍💼 Admin Login"
          onClick={() => navigate("/adminlogin")}
          color="#3b82f6"
        />
        <LoginButton
          label="🏭 Supplier Login"
          onClick={() => navigate("/supplierlogin")}
          color="#f59e0b"
        />
      </div>
    </div>
  );
}

/* Reusable Button Component */
function LoginButton({ label, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "14px 16px",
        borderRadius: 10,
        border: "none",
        background: `linear-gradient(135deg, ${color}, #1f2937)`,
        color: "white",
        fontSize: 16,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.25s ease",
        boxShadow: `0 4px 12px rgba(0,0,0,0.4)`,
      }}
      onMouseEnter={(e) =>
        (e.target.style.boxShadow = `0 8px 22px ${color}80`)
      }
      onMouseLeave={(e) =>
        (e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)")
      }
    >
      {label}
    </button>
  );
}
