
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../adminNav/adminNav";
import axios from "axios";
import Admin from "../admin/admin.js";

// PDF
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// <<< Adjust this path if your logo lives elsewhere >>>
import logo from "../pictures/logo.png";

const API = "http://localhost:5000/Admins";

// Helper: convert local asset to dataURL for jsPDF
async function toDataURL(src) {
  const res = await fetch(src);
  const blob = await res.blob();
  return await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

export default function Admins() {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(API);
        setAdmins(data?.admins || []);
      } catch (e) {
        setError(e?.response?.data?.message || e.message || "Failed to load admins");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this admin?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setAdmins((list) => list.filter((a) => a._id !== id));
    } catch (e) {
      alert(e?.response?.data?.message || e.message || "Delete failed");
    }
  };

  // --- SEARCH (case-insensitive, trims, matches name/email/phone/ID)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return admins;
    return admins.filter((a) => {
      const name = (a.name || "").toLowerCase();
      const email = (a.email || "").toLowerCase();
      const phone = (a.phone || "").toString().toLowerCase();
      const id = (a._id || "").toLowerCase();
      return name.includes(q) || email.includes(q) || phone.includes(q) || id.includes(q);
    });
  }, [admins, query]);

  // --- PDF (with logo + report layout)
  const handleDownloadPdf = useCallback(async () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "A4" });
    const pageW = doc.internal.pageSize.getWidth();
    const marginX = 40;

    // Try to embed logo
    let logoDataURL = null;
    try {
      logoDataURL = await toDataURL(logo);
    } catch (err) {
      console.warn("Logo load failed, continuing without logo:", err);
    }

    // Header band
    doc.setFillColor(12, 18, 40); // deep navy
    doc.rect(0, 0, pageW, 90, "F");

    // Logo
    if (logoDataURL) {
      doc.addImage(logoDataURL, "PNG", marginX, 18, 56, 56);
    }

    // Brand + title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Hype Thread", logoDataURL ? marginX + 66 + 12 : marginX, 36);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Admin Details Report", logoDataURL ? marginX + 66 + 12 : marginX, 62);

    // Sub header
    const subtitle = query.trim()
      ? `Filtered by: "${query.trim()}" • ${filtered.length} result(s)`
      : `All admins • ${filtered.length} total`;
    const generatedOn = new Date().toLocaleString();

    doc.setTextColor(230, 232, 235);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(subtitle, marginX, 108);
    doc.text(`Generated on: ${generatedOn}`, pageW - marginX, 108, { align: "right" });

    // Divider
    doc.setDrawColor(60, 72, 100);
    doc.line(marginX, 120, pageW - marginX, 120);

    // Table
    const columns = [
      { header: "Name", dataKey: "name" },
      { header: "Email", dataKey: "email" },
      { header: "Phone", dataKey: "phone" },
     
    ];
    const rows = filtered.map((a) => ({
      name: a.name || "—",
      email: a.email || "—",
      phone: a.phone || "—",
     
    }));

    autoTable(doc, {
      startY: 136,
      head: [columns.map((c) => c.header)],
      body: rows.map((r) => columns.map((c) => r[c.dataKey])),
      styles: {
        fontSize: 10,
        cellPadding: 6,
        overflow: "linebreak",
        lineColor: [220, 224, 230],
        lineWidth: 0.2,
        textColor: [33, 37, 41],
      },
      headStyles: {
        fillColor: [99, 102, 241], // indigo
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },
      alternateRowStyles: { fillColor: [246, 248, 252] },
      columnStyles: {
        0: { cellWidth: 140 }, // Name
        1: { cellWidth: 170 }, // Email
        2: { cellWidth: 90 },  // Phone
        3: { cellWidth: 130 }, // ID
      },
      margin: { left: marginX, right: marginX },
      didDrawPage: (data) => {
        // Footer
        const pageH = doc.internal.pageSize.getHeight();
        doc.setDrawColor(230, 232, 235);
        doc.line(marginX, pageH - 40, pageW - marginX, pageH - 40);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(90, 96, 110);

        doc.text("Hype_Thread • Admin Report", marginX, pageH - 22);
        doc.text(`Page ${doc.internal.getNumberOfPages()}`, pageW - marginX, pageH - 22, {
          align: "right",
        });
      },
    });

    const fname = `Hype_Thread-admin-report_${new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/[:T]/g, "-")}.pdf`;
    doc.save(fname);
  }, [filtered, query]);

  return (
    <div style={{ display: "flex" }}>
      <Nav />

      <main
        style={{
          flex: 1,
          marginLeft: 250,
          padding: "28px 32px",
          background:
            "radial-gradient(1200px 600px at 10% 10%, rgba(59,130,246,0.08), transparent 60%), radial-gradient(1000px 600px at 90% 80%, rgba(168,85,247,0.07), transparent 60%), linear-gradient(135deg, #0b1022 0%, #0f172a 40%, #0b1324 100%)",
          minHeight: "100vh",
          color: "#e5e7eb",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 18,
            flexWrap: "wrap",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 28,
              lineHeight: 1.1,
              letterSpacing: ".2px",
              color: "#ffffff",
              textShadow: "0 0 10px rgba(99,102,241,0.25)",
            }}
          >
            Admins
          </h1>

          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <input
                placeholder="Search name / email / phone / ID"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                  height: 36,
                  width: 280,
                  padding: "0 36px 0 12px",
                  borderRadius: 10,
                  outline: "none",
                  border: "1px solid rgba(148,163,184,0.25)",
                  background: "linear-gradient(180deg, rgba(2,6,23,0.7), rgba(2,6,23,0.55))",
                  color: "#ffffff",
                  transition: "border-color .15s ease, box-shadow .15s ease",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid rgba(59,130,246,0.55)";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.18)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid rgba(148,163,184,0.25)";
                  e.target.style.boxShadow = "none";
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  title="Clear"
                  style={{
                    position: "absolute",
                    right: 6,
                    top: 4,
                    height: 28,
                    width: 28,
                    borderRadius: 8,
                    background: "rgba(30,41,59,0.75)",
                    border: "1px solid rgba(148,163,184,0.35)",
                    color: "#ffffff",
                    cursor: "pointer",
                    transition: "transform .12s ease, box-shadow .12s ease",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(30,41,59,0.35)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  ×
                </button>
              )}
            </div>

            {/* Add Admin */}
            <Link
              to="/addAdmin"
              style={{
                height: 36,
                display: "inline-flex",
                alignItems: "center",
                padding: "0 14px",
                borderRadius: 10,
                border: "1px solid rgba(148,163,184,0.35)",
                background: "rgba(2,6,23,0.6)",
                color: "#ffffff",
                fontWeight: 700,
                letterSpacing: ".2px",
                textDecoration: "none",
                transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(30,41,59,0.75)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(2,6,23,0.4)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "rgba(2,6,23,0.6)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              + Add admin
            </Link>

            {/* Download PDF (filtered) */}
            <button
              onClick={handleDownloadPdf}
              style={{
                height: 36,
                display: "inline-flex",
                alignItems: "center",
                padding: "0 14px",
                borderRadius: 10,
                border: "1px solid rgba(99,102,241,0.45)",
                background: "rgba(99,102,241,0.18)",
                color: "#ffffff",
                fontWeight: 700,
                letterSpacing: ".2px",
                cursor: "pointer",
                transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(99,102,241,0.26)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(99,102,241,0.25)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "rgba(99,102,241,0.18)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              ⬇ Download PDF
            </button>

            {/* Back to dashboard */}
            <Link
              to="/admin/home"
              style={{
                height: 36,
                display: "inline-flex",
                alignItems: "center",
                padding: "0 14px",
                borderRadius: 10,
                border: "1px solid rgba(148,163,184,0.35)",
                background: "rgba(2,6,23,0.6)",
                color: "#ffffff",
                fontWeight: 700,
                letterSpacing: ".2px",
                textDecoration: "none",
                transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(30,41,59,0.75)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(2,6,23,0.4)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "rgba(2,6,23,0.6)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              ← Back
            </Link>
          </div>
        </div>

        {/* Content */}
        {loading && <p style={{ opacity: 0.9 }}>Loading…</p>}

        {!!error && (
          <div
            style={{
              padding: 12,
              border: "1px solid rgba(239,68,68,0.4)",
              background: "rgba(239,68,68,0.08)",
              color: "#fecaca",
              borderRadius: 10,
              marginTop: 8,
              maxWidth: 720,
            }}
          >
            {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p style={{ opacity: 0.8, marginTop: 10 }}>No admins found.</p>
        )}

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
            marginTop: 12,
          }}
        >
          {filtered.map((a) => (
            <Admin key={a._id} admin={a} onDelete={handleDelete} />
          ))}
        </div>
      </main>
    </div>
  );
}
