
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Admin({ admin, onDelete }) {
  const { _id, name, email, phone } = admin;
  const navigate = useNavigate();

  const card = {
    padding: 16,
    borderRadius: 16,
    border: "1px solid rgba(148,163,184,0.18)",
    background:
      "linear-gradient(180deg, rgba(2,6,23,0.65) 0%, rgba(30,41,59,0.6) 100%)",
    color: "#ffffff",
    boxShadow: "0 12px 34px rgba(2,6,23,0.45)",
    transition:
      "transform .18s ease, box-shadow .18s ease, border-color .18s ease, background .18s ease",
  };
  const label = { margin: "6px 0 0", opacity: 0.9 };
  const row = { display: "flex", gap: 8, marginTop: 10 };

  return (
    <div
      style={card}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(2,6,23,0.55)";
        e.currentTarget.style.border = "1px solid rgba(99,102,241,0.35)";
        e.currentTarget.style.background =
          "linear-gradient(180deg, rgba(2,6,23,0.7) 0%, rgba(30,41,59,0.65) 100%)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 12px 34px rgba(2,6,23,0.45)";
        e.currentTarget.style.border = "1px solid rgba(148,163,184,0.18)";
        e.currentTarget.style.background =
          "linear-gradient(180deg, rgba(2,6,23,0.65) 0%, rgba(30,41,59,0.6) 100%)";
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 800, color: "#ffffff", marginBottom: 4 }}>
        {name || "—"}
      </div>
      <div style={{ fontSize: 12, opacity: 0.9, wordBreak: "break-all", color: "#e5e7eb" }}>
        <strong style={{ opacity: 0.9 }}>ID:</strong> {_id}
      </div>

      <p style={label}>
        <strong>Email:</strong> {email || "—"}
      </p>
      <p style={label}>
        <strong>Phone:</strong> {phone || "—"}
      </p>

      <div style={row}>
        <button
          onClick={() => navigate(`/updateAdmin/${_id}`)}
          style={{
            padding: "8px 10px",
            borderRadius: 10,
            border: "1px solid rgba(99,102,241,0.45)",
            background: "rgba(99,102,241,0.18)",
            color: "#ffffff",
            fontWeight: 700,
            cursor: "pointer",
            transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(99,102,241,0.35)";
            e.currentTarget.style.background = "rgba(99,102,241,0.28)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.background = "rgba(99,102,241,0.18)";
          }}
        >
          Update
        </button>

        <button
          onClick={() => navigate(`/Admins/${_id}/delete`)}
          style={{
            padding: "8px 10px",
            borderRadius: 10,
            border: "1px solid rgba(239,68,68,0.45)",
            background: "rgba(239,68,68,0.12)",
            color: "#ffffff",
            fontWeight: 700,
            cursor: "pointer",
            transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(239,68,68,0.35)";
            e.currentTarget.style.background = "rgba(239,68,68,0.18)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.background = "rgba(239,68,68,0.12)";
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
