

// frontend/src/components/PreDesignList.js
import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function PreDesignList({ onSelect, onDelete, refreshSignal }) {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  async function loadDesigns() {
    try {
      setLoading(true);
      const list = await api.getTShirts();
      // API might return {items:[...]} or just an array — normalize it
      const items = Array.isArray(list) ? list : list?.items || [];
      setDesigns(items);
    } catch (err) {
      console.error("Failed to fetch pre-designs:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDesigns();
    // Auto-refresh every 30 seconds to get status updates
    const interval = setInterval(loadDesigns, 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // when parent bumps refreshSignal after save/delete
  useEffect(() => {
    if (refreshSignal != null) loadDesigns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshSignal]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this design?")) return;
    try {
      await api.deleteTShirt(id);
      setDesigns((prev) => prev.filter((d) => d._id !== id));
      onDelete?.(id);
    } catch (err) {
      console.error("Delete failed:", err);
      alert("❌ Failed to delete design");
    }
  };

  const filteredDesigns = designs.filter((d) =>
    filterStatus === "all" ? true : d.status === filterStatus
  );

  const statusCounts = {
    all: designs.length,
    pending: designs.filter(d => d.status === 'pending').length,
    accepted: designs.filter(d => d.status === 'accepted').length,
    declined: designs.filter(d => d.status === 'declined').length,
  };

  if (loading && designs.length === 0) {
    return <div style={{ color: "#8af0d6" }}>Loading designs…</div>;
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ color: "#8af0d6", margin: 0 }}>📦 My Customizations</h3>
        <button
          onClick={loadDesigns}
          style={{
            background: "#143d4e",
            color: "#8af0d6",
            border: "1px solid #1e5368",
            padding: "8px 16px",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          🔄 Refresh
        </button>
      </div>
      
      {/* Status Filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["all", "pending", "accepted", "declined"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            style={{
              background: filterStatus === status ? "#1e5368" : "#0e2436",
              color: filterStatus === status ? "#8af0d6" : "#94a3b8",
              border: `1px solid ${filterStatus === status ? "#2e6378" : "#12344b"}`,
              padding: "8px 16px",
              borderRadius: 20,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              textTransform: "capitalize",
              transition: "all 0.3s ease",
            }}
          >
            {status} ({statusCounts[status]})
          </button>
        ))}
      </div>

      {!filteredDesigns.length && <p style={{ color: "#94a3b8" }}>No designs found.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 12,
        }}
      >
        {filteredDesigns.map((d) => (
          <div
            key={d._id}
            style={{
              background: "#0e2436",
              borderRadius: 8,
              padding: 8,
              border: "1px solid #12344b",
            }}
          >
            <div
              style={{
                height: 140,
                background: "#06202b",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
              title={d.name}
            >
              {d.frontTexturePath ? (
                <img
                  src={d.frontTexturePath}
                  alt={d.name || "design"}
                  style={{ width: "100%", objectFit: "cover" }}
                />
              ) : (
                <span style={{ color: "#94a3b8" }}>No Image</span>
              )}
            </div>

            <div style={{ marginTop: 8, color: "#e2e8f0" }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{d.name || "Untitled"}</div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  padding: "4px 8px",
                  borderRadius: 12,
                  display: "inline-block",
                  letterSpacing: "0.5px",
                  ...(d.status === "accepted" && {
                    background: "rgba(16,185,129,0.15)",
                    color: "#10b981",
                    border: "1px solid rgba(16,185,129,0.3)",
                  }),
                  ...(d.status === "declined" && {
                    background: "rgba(239,68,68,0.15)",
                    color: "#ef4444",
                    border: "1px solid rgba(239,68,68,0.3)",
                  }),
                  ...((!d.status || d.status === "pending") && {
                    background: "rgba(251,191,36,0.15)",
                    color: "#fbbf24",
                    border: "1px solid rgba(251,191,36,0.3)",
                  }),
                }}
              >
                {d.status === "accepted" && "✓ "}
                {d.status === "declined" && "✕ "}
                {(!d.status || d.status === "pending") && "⏳ "}
                {d.status || "pending"}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button
                onClick={() => onSelect?.(d)}
                style={{
                  flex: 1,
                  background: "#143d4e",
                  color: "#8af0d6",
                  border: "1px solid #1e5368",
                  padding: "6px 8px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(d._id)}
                style={{
                  background: "#7f1d1d",
                  color: "#fee2e2",
                  border: "1px solid #991b1b",
                  padding: "6px 8px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
