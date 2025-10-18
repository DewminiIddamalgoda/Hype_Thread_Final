// // src/Components/updateAdmin/updateAdmin.js
import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function UpdateAdmin() {
  const { id } = useParams();          // expects route like /Admins/:id or /admins/:id/edit
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    phone: "",
    password: "", // optional on update
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // NOTE: keep the casing to match your backend ("Admins")
        const res = await axios.get(`http://localhost:5000/Admins/${id}`);
        const admin = res.data?.admin || res.data; // tolerate either shape
        if (mounted && admin) {
          setInputs({
            name: admin.name || "",
            email: admin.email || "",
            phone: admin.phone || "",
            password: "",
          });
        }
      } catch (err) {
        console.error("Failed to fetch admin:", err.response?.data || err.message);
        alert(`Failed to load admin ❌\n${err.response?.data?.message || err.message}`);
        navigate("/Admins");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id, navigate]);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: inputs.name,
        email: inputs.email,
        phone: inputs.phone,
      };
      if (inputs.password?.trim()) payload.password = inputs.password.trim();

      await axios.put(`http://localhost:5000/Admins/${id}`, payload);
      alert("Admin updated successfully ✅");
      navigate("/Admins");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
      alert(`Failed to update admin ❌\n${err.response?.data?.message || err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="update-admin-page" style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: 250,
          minHeight: "100vh",
          background: "#0f172a",
          padding: 32,
          color: "white",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ margin: 0, color: "#ffffff", textShadow: "0 0 10px rgba(99,102,241,0.25)" }}>✏️ Update Admin</h1>
          <button
            type="button"
            onClick={() => navigate("/Admins")}
            style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#475569", color: "#fff", cursor: "pointer", fontWeight: 600 }}
          >
            Back to Admins
          </button>
        </div>

        {loading ? (
          <p>Loading admin…</p>
        ) : (
          <form
            className="update-admin-form"
            onSubmit={handleSubmit}
            style={{
              maxWidth: 720,
              background: "rgba(30,41,59,0.6)",
              border: "1px solid rgba(148,163,184,0.18)",
              borderRadius: 16,
              padding: 24,
              boxShadow: "0 20px 60px rgba(2,6,23,0.45)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {/* Name */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 6, color: "#e5e7eb" }}>Full Name</label>
              <input
                type="text"
                name="name"
                value={inputs.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid rgba(148,163,184,0.25)",
                  outline: "none",
                  background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
                  color: "#fff",
                }}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 6, color: "#e5e7eb" }}>Email</label>
              <input
                type="email"
                name="email"
                value={inputs.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid rgba(148,163,184,0.25)",
                  outline: "none",
                  background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
                  color: "#fff",
                }}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 6, color: "#e5e7eb" }}>Phone</label>
              <input
                type="tel"
                name="phone"
                value={inputs.phone}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid rgba(148,163,184,0.25)",
                  outline: "none",
                  background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
                  color: "#fff",
                }}
              />
            </div>

            {/* Password (optional) */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 6, color: "#e5e7eb" }}>
                Password <span style={{ opacity: 0.7 }}>(leave blank to keep current)</span>
              </label>
              <input
                type="password"
                name="password"
                value={inputs.password}
                onChange={handleChange}
                placeholder="New password (optional)"
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid rgba(148,163,184,0.25)",
                  outline: "none",
                  background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
                  color: "#fff",
                }}
              />
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", gridColumn: "1 / -1" }}>
              <button
                type="button"
                onClick={() => navigate("/Admins")}
                style={{ background: "#64748b", color: "white", border: "none", padding: "12px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", border: "none", padding: "12px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 700, letterSpacing: 0.3, opacity: saving ? 0.7 : 1, boxShadow: "0 10px 24px rgba(30,64,175,0.45)" }}
                disabled={saving}
              >
                {saving ? "Saving..." : "Update Admin"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default UpdateAdmin;
