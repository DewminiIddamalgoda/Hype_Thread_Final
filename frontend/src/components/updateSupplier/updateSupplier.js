

import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import { getSupplier, updateSupplierApi } from "../../api/suppliers";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../pictures/logo.png";

export default function UpdateSupplier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", address: "", categories: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getSupplier(id);
        const s = data?.supplier || {};
        setForm({
          ...s,
          categories: (s.categories || []).join(", "),
        });
      } catch (e) {
        setError(e?.response?.data?.message || e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true); 
    setError("");
    try {
      const payload = {
        ...form,
        categories: form.categories
          ? form.categories.split(",").map(s => s.trim()).filter(Boolean)
          : [],
      };
      await updateSupplierApi(id, payload);
      navigate("/suppliers/list");
    } catch (e) {
      setError(e?.response?.data?.message || e.message);
    } finally { 
      setSaving(false); 
    }
  }

  // ✅ PDF download
  const handleDownloadPdf = async () => {
    const pdf = new jsPDF("p", "pt", "a4");
    const pageW = pdf.internal.pageSize.getWidth();

    pdf.setFillColor(12, 18, 40);
    pdf.rect(0, 0, pageW, 90, "F");

    try {
      const logoImg = new Image();
      logoImg.src = logo;
      await new Promise((res, rej) => {
        logoImg.onload = res;
        logoImg.onerror = rej;
      });
      pdf.addImage(logoImg, "PNG", 40, 18, 50, 50);
    } catch (err) {
      console.warn("Logo failed, skipping");
    }

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text("Hype Thread Pvt Ltd", 110, 32);

    pdf.setFontSize(22);
    pdf.text("Updated Supplier Report", 110, 58);

    autoTable(pdf, {
      startY: 110,
      head: [["Field", "Value"]],
      body: [
        ["Name", form.name || "—"],
        ["Email", form.email || "—"],
        ["Phone", form.phone || "—"],
        ["Company", form.company || "—"],
        ["Address", form.address || "—"],
        ["Categories", form.categories || "—"],
      ],
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 11, cellPadding: 6 },
      margin: { left: 40, right: 40 },
    });

    const pageH = pdf.internal.pageSize.getHeight();
    pdf.setFontSize(10);
    pdf.setTextColor(120);
    pdf.text(`Generated on: ${new Date().toLocaleString()}`, 40, pageH - 20);

    pdf.save(
      `Supplier_${form.name || "Updated"}_${new Date()
        .toISOString()
        .slice(0, 19)
        .replace(/[:T]/g, "-")}.pdf`
    );
  };

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: 250,
          padding: "40px",
          background: "linear-gradient(135deg, #0f172a, #1e293b)",
          minHeight: "100vh",
          color: "white",
          fontFamily: "Inter, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Header */}
        <div
          style={{
            width: "100%",
            maxWidth: 800,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 16,
            padding: "20px 28px",
            marginBottom: 30,
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 22px rgba(0,0,0,0.4)",
          }}
        >
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color:"white" }}>
            ✏️ Update Supplier
          </h1>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => navigate(-1)} style={backBtn}>
              ⬅ Back
            </button>
            <button onClick={handleDownloadPdf} style={pdfBtn}>
              ⬇ Download PDF
            </button>
          </div>
        </div>

        {/* Form */}
        {loading ? (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>Loading...</p>
        ) : (
          <form
            onSubmit={onSubmit}
            style={{
              width: "100%",
              maxWidth: 700,
              margin: "0 auto",
              background: "rgba(255,255,255,0.05)",
              padding: "30px 28px",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 8px 22px rgba(0,0,0,0.4)",
              display: "grid",
              gap: 16,
              backdropFilter: "blur(12px)",
            }}
          >
            {["name", "email", "phone", "company", "address"].map((k) => (
              <input
                key={k}
                name={k}
                value={form[k] || ""}
                onChange={onChange}
                placeholder={k.charAt(0).toUpperCase() + k.slice(1)}
                required={k === "name"}
                style={inputStyle}
              />
            ))}
            <input
              name="categories"
              value={form.categories || ""}
              onChange={onChange}
              placeholder="Categories (comma separated)"
              style={inputStyle}
            />
            {error && (
              <div style={{ color: "#fca5a5", fontSize: 14 }}>{error}</div>
            )}
            <button disabled={saving} style={submitBtn}>
              {saving ? "Saving..." : "💾 Update Supplier"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const inputStyle = {
  padding: "14px 16px",
  borderRadius: 10,
  border: "1px solid #1f2937",
  background: "#111827",
  color: "white",
  fontSize: 15,
  transition: "all 0.25s ease",
};
const submitBtn = {
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "white",
  padding: "14px 18px",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
  transition: "all 0.25s ease",
};
const backBtn = {
  background: "transparent",
  color: "#f87171",
  border: "1px solid #f87171",
  padding: "10px 16px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.25s ease",
};
const pdfBtn = {
  background: "#3b82f6",
  color: "white",
  padding: "10px 18px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  border: "none",
  transition: "all 0.25s ease",
};
