import React, { useState } from "react";
import api from "../api/api";

export default function UserRegister({ onRegistered }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", { username, email, password });
      setMsg("✅ Registration successful! You can now log in.");
      if (onRegistered) onRegistered(); 
    } catch (err) {
      setMsg(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)",
        padding: 20,
      }}
    >
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div
        style={{
          maxWidth: 420,
          width: "100%",
          padding: 30,
          background: "linear-gradient(145deg, #0f1b2d, #081a2a)",
          borderRadius: 15,
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
          color: "#fff",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          animation: "fadeUp .6s ease-out both",
        }}
      >
        <h2
          style={{
            color: "#64ffda",
            textAlign: "center",
            marginBottom: 20,
            textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
          }}
        >
          Create Account
        </h2>

        {msg && (
          <p
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              padding: 10,
              borderRadius: 8,
              color: msg.includes("✅") ? "#00ff6a" : "#ff4d6d",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            {msg}
          </p>
        )}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{
              display: "block",
              width: "100%",
              margin: "12px 0",
              padding: 12,
              borderRadius: 10,
              border: "1px solid #1e90ff",
              background: "#0a1521",
              color: "#fff",
              fontSize: 16,
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              display: "block",
              width: "100%",
              margin: "12px 0",
              padding: 12,
              borderRadius: 10,
              border: "1px solid #1e90ff",
              background: "#0a1521",
              color: "#fff",
              fontSize: 16,
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              display: "block",
              width: "100%",
              margin: "12px 0",
              padding: 12,
              borderRadius: 10,
              border: "1px solid #1e90ff",
              background: "#0a1521",
              color: "#fff",
              fontSize: 16,
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #1e90ff, #64ffda)",
              color: "#081a2a",
              padding: "12px 0",
              marginTop: 15,
              border: "none",
              borderRadius: 10,
              fontSize: 16,
              fontWeight: "bold",
              cursor: "pointer",
              transition: "transform .12s ease, box-shadow .2s ease",
              boxShadow: "0 10px 24px rgba(100,255,218,0.25)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 14px 32px rgba(100,255,218,0.35)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 24px rgba(100,255,218,0.25)';
            }}
          >
            Register
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "#7aa7c7" }}>
          Already have an account? <span 
            style={{ color: "#64ffda", cursor: "pointer" }}
            onClick={() => window.location.href = "/userlogin"}
          >Login</span>
        </p>
      </div>
    </div>
  );
}
