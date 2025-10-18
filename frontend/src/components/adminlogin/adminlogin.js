import React, { useState } from "react";
import { FaUserShield, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../pictures/logo.png"; // adjust if your path differs

// Optional: use an env var if you have one (REACT_APP_API_URL)
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false,
  });
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username || !formData.password) {
      setError("Please enter both username and password.");
      return;
    }

    setSubmitting(true);
    try {
      // Backend expects: { email, password }
      const payload = { email: formData.username.trim(), password: formData.password };
      const res = await axios.post(`${API_BASE}/Admins/login`, payload, {
        withCredentials: false, // set to true only if your backend uses httpOnly cookies
        headers: { "Content-Type": "application/json" },
      });

      // Expecting { success: true, token, message }
      if (!res?.data?.success || !res?.data?.token) {
        throw new Error(res?.data?.message || "Login failed");
      }

      const { token } = res.data;

      // Persist token: localStorage if Remember me, otherwise sessionStorage
      if (formData.remember) {
        localStorage.setItem("authToken", token);
      } else {
        sessionStorage.setItem("authToken", token);
      }

      // Optionally persist a lightweight flag
      localStorage.setItem("authRole", "admin");

      // Navigate to admin home (change path if yours differs)
      navigate("/admin/home");
    } catch (err) {
      // Show backend message when available (e.g., 401 "Invalid email or password")
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to sign in. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="admin-login"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(1200px 600px at 10% 10%, rgba(59,130,246,0.15), transparent 60%), radial-gradient(1000px 600px at 90% 80%, rgba(168,85,247,0.14), transparent 60%), linear-gradient(135deg, #0b1022 0%, #0f172a 40%, #0b1324 100%)",
        padding: 16,
      }}
    >
      <div
        className="admin-card"
        style={{
          width: 380,
          maxWidth: "92vw",
          padding: "28px 28px 22px",
          borderRadius: 18,
          background: "rgba(30, 41, 59, 0.62)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(148,163,184,0.15)",
          boxShadow: "0 20px 60px rgba(2,6,23,0.6)",
          color: "#e5e7eb",
          transition: "transform .2s ease, box-shadow .2s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 24px 70px rgba(2,6,23,0.6)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 20px 60px rgba(2,6,23,0.6)";
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <img
            src={logo}
            alt="Brand Logo"
            style={{
              width: 64,
              height: 64,
              objectFit: "contain",
              borderRadius: 12,
              boxShadow: "0 6px 24px rgba(0,0,0,0.45)",
            }}
          />
          <h2 style={{ margin: "6px 0 2px", fontWeight: 800, letterSpacing: 0.2, color: "#ffffff", textShadow: "0 0 10px rgba(99,102,241,0.25)" }}>Admin Login</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#cbd5e1", textAlign: "center" }}>
            Welcome back! Please sign in to manage your dashboard.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 18,
            padding: 12,
            borderRadius: 14,
            background: "rgba(2,6,23,0.35)",
            border: "1px solid rgba(148,163,184,0.12)",
          }}
        >
          {/* Error */}
          {error && (
            <div
              style={{
                marginBottom: 12,
                padding: "10px 12px",
                borderRadius: 10,
                border: "1px solid rgba(239,68,68,0.35)",
                background: "rgba(239,68,68,0.12)",
                color: "#ffffff",
                fontSize: 13,
                boxShadow: "0 6px 20px rgba(239,68,68,0.25)",
              }}
            >
              {error}
            </div>
          )}

          {/* Username (used as email for backend) */}
          <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#e5e7eb" }}>
            Username
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
              borderRadius: 12,
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.18)",
              outline: "2px solid transparent",
              outlineOffset: 0,
              marginBottom: 14,
              transition: "border-color .15s ease, box-shadow .15s ease",
            }}
          >
            <FaUserShield style={{ marginRight: 10, opacity: 0.9 }} />
            <input
              type="text"
              name="username"
              placeholder="Enter username (email)"
              value={formData.username}
              onChange={handleChange}
              required
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                flex: 1,
                color: "#fff",
                fontSize: 14,
              }}
              onFocus={(e) => (e.target.parentElement.style.border = "1px solid rgba(59,130,246,0.55)")}
              onBlur={(e) => (e.target.parentElement.style.border = "1px solid rgba(148,163,184,0.18)")}
            />
          </div>

          {/* Password */}
          <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#e5e7eb" }}>
            Password
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
              borderRadius: 12,
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.18)",
              marginBottom: 10,
              transition: "border-color .15s ease, box-shadow .15s ease",
            }}
          >
            <FaLock style={{ marginRight: 10, opacity: 0.9 }} />
            <input
              type={showPwd ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                flex: 1,
                color: "#fff",
                fontSize: 14,
              }}
              onFocus={(e) => (e.target.parentElement.style.border = "1px solid rgba(59,130,246,0.55)")}
              onBlur={(e) => (e.target.parentElement.style.border = "1px solid rgba(148,163,184,0.18)")}
            />
            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              aria-label={showPwd ? "Hide password" : "Show password"}
              style={{
                border: "none",
                background: "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
                padding: 4,
              }}
            >
              {showPwd ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Row: remember + forgot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              gap: 8,
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                style={{ accentColor: "#3b82f6" }}
              />
              Remember me
            </label>

            <a
              href="#"
              style={{
                fontSize: 13,
                color: "#ffffff",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
            >
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%",
              padding: "12px 14px",
              border: "none",
              borderRadius: 12,
              background:
                "linear-gradient(135deg, rgba(59,130,246,0.95), rgba(30,64,175,0.95))",
              color: "#fff",
              fontWeight: 700,
              letterSpacing: 0.2,
              cursor: submitting ? "not-allowed" : "pointer",
              boxShadow: "0 10px 24px rgba(30,64,175,0.45)",
              transform: submitting ? "none" : "translateY(0)",
              transition: "transform 0.15s ease",
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "translateY(1px)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p
          style={{
            marginTop: 14,
            fontSize: 12,
            color: "#94a3b8",
            textAlign: "center",
          }}
        ></p>
      </div>
    </div>
  );
}

export default AdminLogin;
