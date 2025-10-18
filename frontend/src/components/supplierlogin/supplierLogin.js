import React, { useState } from "react";
import { FaUser, FaPhone, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../pictures/logo.png";

const API_BASE =
  import.meta?.env?.VITE_API_BASE_URL ||
  process.env.REACT_APP_API_URL ||
  "http://localhost:5000";

export default function SupplierLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", phone: "", remember: false });
  const [showPhone, setShowPhone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email || !form.phone) {
      setError("Please enter both email and mobile.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = { email: form.email.trim(), phone: form.phone.trim() };
      const res = await axios.post(`${API_BASE}/Suppliers/login`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (!res?.data?.success || !res?.data?.token) {
        throw new Error(res?.data?.message || "Login failed");
      }

      const { token, supplier } = res.data;

      if (form.remember) {
        localStorage.setItem("supplierToken", token);
        localStorage.setItem("supplierId", supplier?._id || "");
      } else {
        sessionStorage.setItem("supplierToken", token);
        sessionStorage.setItem("supplierId", supplier?._id || "");
      }

      localStorage.setItem("authRole", "supplier");
      navigate("/supplier/profile");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to sign in. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="supplier-login"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #0b1022 0%, #0f172a 40%, #0b1324 100%)",
        fontFamily: "Inter, sans-serif",
        position: "relative",
      }}
    >
      {/* Animated Gradient Blobs */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle at 30% 30%, #3b82f6, transparent 60%)",
          filter: "blur(120px)",
          animation: "float1 12s ease-in-out infinite alternate",
          top: "-10%",
          left: "-20%",
          opacity: 0.5,
          zIndex: 0,
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle at 70% 70%, #a855f7, transparent 60%)",
          filter: "blur(120px)",
          animation: "float2 14s ease-in-out infinite alternate",
          bottom: "-15%",
          right: "-10%",
          opacity: 0.5,
          zIndex: 0,
        }}
      ></div>

      {/* Main Card */}
      <div
        className="supplier-card"
        style={{
          width: 400,
          maxWidth: "92vw",
          padding: "32px 30px 28px",
          borderRadius: 20,
          background: "rgba(17, 24, 39, 0.65)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(148,163,184,0.25)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.6), inset 0 0 20px rgba(59,130,246,0.15)",
          color: "#f1f5f9",
          position: "relative",
          zIndex: 1,
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow =
            "0 18px 50px rgba(59,130,246,0.25), 0 0 25px rgba(147,51,234,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 12px 40px rgba(0,0,0,0.6), inset 0 0 20px rgba(59,130,246,0.15)";
        }}
      >
        {/* Logo & Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <img
            src={logo}
            alt="Brand Logo"
            style={{
              width: 70,
              height: 70,
              objectFit: "contain",
              borderRadius: 14,
              boxShadow: "0 6px 20px rgba(59,130,246,0.4)",
              animation: "pulse 2.5s ease-in-out infinite",
            }}
          />
          <h2
            style={{
              margin: "6px 0 2px",
              fontWeight: 700,
              letterSpacing: 0.2,
              background: "linear-gradient(90deg,#3b82f6,#9333ea)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Supplier Login
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              color: "#cbd5e1",
              textAlign: "center",
            }}
          >
            Sign in with your email and registered mobile number.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div
            style={{
              marginTop: 14,
              marginBottom: 14,
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid rgba(239,68,68,0.35)",
              background: "rgba(239,68,68,0.12)",
              color: "#fecaca",
              fontSize: 13,
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
          {/* Email */}
          <label
            style={{
              display: "block",
              marginBottom: 6,
              fontSize: 13,
              color: "#cbd5e1",
            }}
          >
            Email
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
              borderRadius: 12,
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.25)",
              marginBottom: 14,
              transition: "border 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.border = "1px solid #3b82f6")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.border = "1px solid rgba(148,163,184,0.25)")
            }
          >
            <FaUser style={{ marginRight: 10, opacity: 0.9 }} />
            <input
              type="email"
              name="email"
              placeholder="supplier@example.com"
              value={form.email}
              onChange={onChange}
              required
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                flex: 1,
                color: "#fff",
                fontSize: 14,
              }}
            />
          </div>

          {/* Phone / Password */}
          <label
            style={{
              display: "block",
              marginBottom: 6,
              fontSize: 13,
              color: "#cbd5e1",
            }}
          >
            Password (registered mobile number)
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
              borderRadius: 12,
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.25)",
              marginBottom: 10,
              transition: "border 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.border = "1px solid #9333ea")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.border = "1px solid rgba(148,163,184,0.25)")
            }
          >
            <FaPhone style={{ marginRight: 10, opacity: 0.9 }} />
            <input
              type={showPhone ? "text" : "tel"}
              name="phone"
              placeholder="07X-XXXXXXX"
              value={form.phone}
              onChange={onChange}
              required
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                flex: 1,
                color: "#fff",
                fontSize: 14,
              }}
            />
            <button
              type="button"
              onClick={() => setShowPhone((s) => !s)}
              style={{
                border: "none",
                background: "transparent",
                color: "#cbd5e1",
                cursor: "pointer",
                padding: 4,
              }}
              aria-label={showPhone ? "Hide" : "Show"}
            >
              {showPhone ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Remember Me */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              gap: 8,
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
              }}
            >
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={onChange}
                style={{ accentColor: "#3b82f6" }}
              />
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%",
              padding: "12px 14px",
              border: "none",
              borderRadius: 12,
              background:
                "linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)",
              color: "#fff",
              fontWeight: 700,
              letterSpacing: 0.3,
              cursor: submitting ? "not-allowed" : "pointer",
              boxShadow: "0 10px 30px rgba(59,130,246,0.4)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 14px 35px rgba(147,51,234,0.5)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(59,130,246,0.4)")
            }
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      {/* Keyframes (inline CSS animation) */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.08); }
          }
          @keyframes float1 {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(40px) rotate(15deg); }
          }
          @keyframes float2 {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(-40px) rotate(-15deg); }
          }
        `}
      </style>
    </div>
  );
}
