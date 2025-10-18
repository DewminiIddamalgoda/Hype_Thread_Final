
import React, { useState } from "react";
import Nav from "../adminNav/adminNav";
import { createSupplier } from "../../api/suppliers";
import { useNavigate } from "react-router-dom";

export default function AddSupplier() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    categories: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
    setSuccess("");
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    // ---------- FRONTEND VALIDATION ----------
    if (!form.name.trim()) {
      return setError("Supplier name is required.");
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError("Invalid email address format.");
    }

    if (form.phone && !/^\+?\d{7,15}$/.test(form.phone)) {
      return setError("Phone number must contain only digits (7–15 digits).");
    }

    if (form.company && form.company.length < 2) {
      return setError("Company name is too short.");
    }

    if (form.address && form.address.length < 5) {
      return setError("Please provide a more detailed address.");
    }

    const categories = form.categories
      ? form.categories.split(",").map((c) => c.trim()).filter(Boolean)
      : [];

    // ---------- SUBMIT ----------
    setSaving(true);
    try {
      await createSupplier({ ...form, categories });
      setSuccess("✅ Supplier added successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        categories: "",
      });
      setTimeout(() => navigate("/suppliers/list"), 800);
    } catch (e) {
      setError(e?.response?.data?.message || e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: 250,
          padding: 32,
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 30,
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.8rem",color:"white" }}>➕ Add Supplier</h1>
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

        {/* Form */}
        <form
          onSubmit={onSubmit}
          style={{
            maxWidth: 600,
            background: "#111827",
            padding: 24,
            borderRadius: 16,
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
            display: "grid",
            gap: 16,
          }}
        >
          {["name", "email", "phone", "company", "address"].map((k) => (
            <input
              key={k}
              name={k}
              type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
              value={form[k]}
              onChange={onChange}
              placeholder={k.charAt(0).toUpperCase() + k.slice(1)}
              required={k === "name"}
              style={{
                ...inputStyle,
                border:
                  error.toLowerCase().includes(k) && "1px solid #ef4444",
              }}
            />
          ))}

          <input
            name="categories"
            value={form.categories}
            onChange={onChange}
            placeholder="Categories (comma separated)"
            style={inputStyle}
          />

          {error && (
            <div
              style={{
                background: "#7f1d1d",
                padding: "8px 12px",
                borderRadius: 6,
                fontSize: 14,
              }}
            >
              ❌ {error}
            </div>
          )}

          {success && (
            <div
              style={{
                background: "#14532d",
                padding: "8px 12px",
                borderRadius: 6,
                fontSize: 14,
              }}
            >
              {success}
            </div>
          )}

          <button disabled={saving} style={submitBtn}>
            {saving ? "Saving..." : "✅ Save Supplier"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #1f2937",
  background: "#1e293b",
  color: "white",
  fontSize: 14,
  outline: "none",
};

const submitBtn = {
  background: "linear-gradient(135deg, #10b981, #059669)",
  color: "white",
  padding: "12px 16px",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: 15,
  transition: "0.2s",
};
