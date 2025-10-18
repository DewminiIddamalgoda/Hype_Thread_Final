// import React, { useState } from "react";
// import api from "../api/api";

// export default function UserLogin({ onLogin }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/auth/login", { email, password });
//       localStorage.setItem("userToken", res.data.token);
//       onLogin(res.data.user);
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "auto", padding: 20, background: "#0d1b2a", borderRadius: 10 }}>
//       <h2 style={{ color: "#64ffda" }}>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleLogin}>
//         <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ display: "block", width: "100%", margin: "8px 0", padding: 8 }} />
//         <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ display: "block", width: "100%", margin: "8px 0", padding: 8 }} />
//         <button type="submit" style={{ background: "#64ffda", padding: "10px 15px", border: "none", borderRadius: 6 }}>Login</button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import api from "../api/api";

export default function UserLogin({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("userToken", res.data.token);
      localStorage.setItem("userData", JSON.stringify(res.data.user));
      onLogin(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
          Login
        </h2>

        {error && (
          <p
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              padding: 10,
              borderRadius: 8,
              color: "#ff4d6d",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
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
            Login
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "#7aa7c7" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "#64ffda", cursor: "pointer", fontWeight: "bold" }}
            onClick={() => window.location.href = "/userregister"}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
