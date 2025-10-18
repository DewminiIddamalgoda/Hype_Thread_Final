import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../adminNav/adminNav";
import { listSuppliers, deleteSupplierApi } from "../../api/suppliers";

export default function Suppliers() {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try {
      const { data } = await listSuppliers();
      setSuppliers(data?.suppliers || []);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to load suppliers");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return suppliers;
    return suppliers.filter((s) =>
      [s.name, s.company, s.email, s.phone]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [query, suppliers]);

  async function onDelete(id) {
    if (!window.confirm("Delete this supplier?")) return;
    try {
      await deleteSupplierApi(id);
      load();
    } catch (e) {
      alert(e?.response?.data?.message || e.message);
    }
  }

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: 250,
          padding: 24,
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
        }}
      >
        {/* Heading + Back button */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0, color: "#ffffff", textShadow: "0 0 10px rgba(99,102,241,0.25)" }}>Suppliers</h1>

          <button
            onClick={() => navigate(-1)}
            style={{
              background: "transparent",
              color: "#3b82f6",
              border: "1px solid #3b82f6",
              padding: "6px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ⬅ Back
          </button>
        </div>

        {/* Search + Add */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name/company/email/phone"
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 8,
              border: "1px solid rgba(148,163,184,0.25)",
              background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
              color: "#ffffff",
              fontFamily:
                "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
            }}
          />
          <Link to="/supplier/add" className="btn" style={btnStyle}>
            + Add Supplier
          </Link>
        </div>

        {/* Suppliers List */}
        {loading ? (
          <div>Loading…</div>
        ) : error ? (
          <div style={{ color: "#fca5a5" }}>{error}</div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {filtered.map((s) => (
              <div
                key={s._id}
                style={{
                  background: "#111827",
                  padding: 20,
                  borderRadius: 12,
                  border: "1px solid #1f2937",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
                    {s.name}
                  </h3>
                  <p style={{ margin: "4px 0", opacity: 0.8 }}>
                    {s.company || "—"}
                  </p>
                  <p style={{ margin: "4px 0", fontSize: 14, opacity: 0.9 }}>
                    📧 {s.email || "—"}
                  </p>
                  <p style={{ margin: "4px 0", fontSize: 14, opacity: 0.9 }}>
                    📞 {s.phone || "—"}
                  </p>
                  <p
                    style={{
                      marginTop: 10,
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#3b82f6",
                    }}
                  >
                    📦 Orders: {s.totalOrders ?? 0}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <Link to={`/supplier/${s._id}/orders`} style={smallBtn}>
                    Orders
                  </Link>
                  <Link to={`/supplier/${s._id}/history`} style={smallBtn}>
                    History
                  </Link>
                  <Link to={`/supplier/${s._id}`} style={smallBtn}>
                    Edit
                  </Link>
                  <button
                    onClick={() => onDelete(s._id)}
                    style={{ ...smallBtn, background: "#7f1d1d" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {!filtered.length && (
              <p style={{ gridColumn: "1/-1", textAlign: "center", opacity: 0.8 }}>
                No suppliers found.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  background: "#2563eb",
  color: "white",
  padding: "10px 12px",
  borderRadius: 8,
  textDecoration: "none",
};

const smallBtn = {
  background: "#1f2937",
  color: "white",
  padding: "6px 10px",
  borderRadius: 6,
  textDecoration: "none",
  border: "1px solid #374151",
  fontSize: 13,
};
