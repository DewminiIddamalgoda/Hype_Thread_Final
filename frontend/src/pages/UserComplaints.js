// src/pages/UserComplaints.js
import React, { useState } from "react";
import axios from "axios";

export default function UserComplaints() {
  const [email, setEmail] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/tickets", {
        params: { email },
      });
      setComplaints(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load complaints:", err);
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>📋 My Complaints</h1>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button
          onClick={fetchComplaints}
          style={{ padding: "10px 20px", background: "#2563eb", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
        >
          View Complaints
        </button>
      </div>

      {loading ? (
        <p>Loading your complaints...</p>
      ) : complaints.length === 0 ? (
        <p>No complaints found for this email.</p>
      ) : (
        complaints.map((c) => (
          <div key={c._id} style={{ border: "1px solid #ddd", padding: "12px", marginBottom: "12px", borderRadius: "6px", background: "#0c263fff", color: "#fff" }}>
            <h3>{c.subject}</h3>
            {c.orderId && <p><strong>Order ID:</strong> {c.orderId}</p>}
            <p><strong>Status:</strong> {c.status || "Open"}</p>
            {c.message && <p>{c.message}</p>}
            <p style={{ fontSize: "12px", color: "#ccc" }}>Submitted on {new Date(c.createdAt).toLocaleString()}</p>
          </div>
        ))
      )}
    </section>
  );
}
