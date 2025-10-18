import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function DeleteAdmin() {
  const { id } = useParams(); // expects /Admins/:id/delete or /deleteAdmin/:id
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // Load admin details (for confirmation UI)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // Keep the same casing your backend uses ("Admins")
        const res = await axios.get(`http://localhost:5000/Admins/${id}`);
        const data = res.data?.admin || res.data;
        if (mounted) setAdmin(data);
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

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this admin? This cannot be undone.")) return;

    setDeleting(true);
    try {
      await axios.delete(`http://localhost:5000/Admins/${id}`);
      alert("Admin deleted successfully ✅");
      navigate("/Admins");
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      alert(`Failed to delete admin ❌\n${err.response?.data?.message || err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ display: "flex" }}>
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
          <h1 style={{ margin: 0, color: "#ffffff", textShadow: "0 0 10px rgba(99,102,241,0.2)" }}>🗑️ Delete Admin</h1>
          <button
            type="button"
            onClick={() => navigate("/Admins")}
            style={{ padding: "10px 16px", border: "none", borderRadius: 8, background: "#475569", color: "#fff", cursor: "pointer", fontWeight: 600 }}
          >
            Back to Admins
          </button>
        </div>

        {loading ? (
          <p>Loading admin…</p>
        ) : !admin ? (
          <p>Admin not found.</p>
        ) : (
          <div
            style={{
              maxWidth: 520,
              background: "#1e293b",
              padding: 24,
              borderRadius: 12,
              boxShadow: "0 0 12px rgba(0,0,0,0.4)",
            }}
          >
            <p style={{ marginBottom: 8, opacity: 0.9 }}>
              You are about to permanently delete the following admin:
            </p>
            <div style={{ lineHeight: 1.8, marginBottom: 16 }}>
              <div><strong>Name:</strong> {admin.name}</div>
              <div><strong>Email:</strong> {admin.email}</div>
              <div><strong>Phone:</strong> {admin.phone}</div>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={() => navigate("/Admins")}
                style={{ background: "#64748b", color: "white", border: "none", padding: "12px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                style={{ background: "#dc2626", color: "white", border: "none", padding: "12px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 700, letterSpacing: 0.3, opacity: deleting ? 0.7 : 1 }}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Admin"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeleteAdmin;
