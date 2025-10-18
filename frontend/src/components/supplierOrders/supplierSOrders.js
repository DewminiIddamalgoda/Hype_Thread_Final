
import React, { useEffect, useState } from "react";
import {
  listOrdersBySupplier,
  updateOrderStatusApi,
  getSupplier,
} from "../../api/suppliers";
import { useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../pictures/logo.png";

export default function SupplierSOrders() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [{ data: s }, { data: o }] = await Promise.all([
        getSupplier(id),
        listOrdersBySupplier(id),
      ]);
      setSupplier(s?.supplier || null);
      setOrders(o?.orders || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function setStatus(orderId, status) {
    await updateOrderStatusApi(orderId, status);
    load();
  }

  function signOut() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/";
  }

  // ✅ NavBar
  const Header = () => (
    <header style={header}>
      <h1 style={headerTitle}>Supplier Dashboard</h1>
      <nav style={nav}>
        <a href="/supplier/profile"className="nav-link" >
            👤 Profile
        </a>
        <a href={id ? `/supplierS/${id}/orders` : "#"} className="nav-link">
          📦 Orders
        </a>
        <a href={id ? `/supplierS/${id}/history` : "#"} className="nav-link">
          📜 History
        </a>
        <a href="/supplierS/community" className="nav-link">
          👥 Community
        </a>
        <button onClick={signOut} style={signOutBtn}>
          🚪 Sign Out
        </button>
      </nav>
    </header>
  );

  // ✅ PDF Export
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
    pdf.text("Supplier Orders Report", 110, 58);

    autoTable(pdf, {
      startY: 110,
      head: [["Supplier Name", "Company", "Email", "Phone"]],
      body: [[
        supplier?.name || "—",
        supplier?.company || "—",
        supplier?.email || "—",
        supplier?.phone || "—",
      ]],
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
      styles: { fontSize: 11, cellPadding: 6 },
      margin: { left: 40, right: 40 },
    });

    autoTable(pdf, {
      startY: pdf.lastAutoTable.finalY + 20,
      head: [["Order ID", "Status", "Total Amount", "Products"]],
      body: orders.map((o) => [
        o._id.slice(-6).toUpperCase(),
        o.status,
        o.totalAmount?.toLocaleString?.() || o.totalAmount,
        o.products
          .map(
            (p) =>
              `${p.name} (${p.size}/${p.color}) × ${p.quantity} @ ${p.unitPrice}`
          )
          .join("\n"),
      ]),
      headStyles: { fillColor: [16, 185, 129], textColor: 255 },
      styles: { fontSize: 10, cellPadding: 6, valign: "top" },
    });

    pdf.save(
      `Supplier_${supplier?.name || "Orders"}_Report_${new Date()
        .toISOString()
        .slice(0, 19)
        .replace(/[:T]/g, "-")}.pdf`
    );
  };

  return (
    <div
      style={{
        flex: 1,
        padding: 24,
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <Header />

      {/* Back Button aligned */}
      <div style={{ maxWidth: 960, margin: "20px auto" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "transparent",
            color: "#f87171",
            border: "1px solid #f87171",
            padding: "8px 16px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ⬅ Back
        </button>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Orders Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 700, color:"white" }}>
            Orders — {supplier?.name || "Supplier"}
          </h1>
          <button
            onClick={handleDownloadPdf}
            style={{
              background: "#3b82f6",
              color: "white",
              padding: "10px 14px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            ⬇ Order Report
          </button>
        </div>

        {/* Orders Section */}
        {loading ? (
          <div style={{ textAlign: "center", marginTop: 40 }}>Loading...</div>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {orders.map((o) => (
              <div key={o._id} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      Order #{o._id.slice(-6).toUpperCase()}
                    </div>
                    <div style={{ fontSize: 13, opacity: 0.8 }}>
                      Status:{" "}
                      <span style={{ color: "#38bdf8", fontWeight: 600 }}>
                        {o.status}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["pending","processing","shipped","delivered","cancelled"].map((st) => (
                      <button
                        key={st}
                        onClick={() => setStatus(o._id, st)}
                        style={{
                          padding: "6px 8px",
                          borderRadius: 6,
                          border: "1px solid #374151",
                          background: o.status === st ? "#3b82f6" : "#1f2937",
                          color: "white",
                          cursor: "pointer",
                          fontSize: 12,
                        }}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 10, color: "#10b981", fontWeight: 600 }}>
                  Total: {o.totalAmount?.toLocaleString?.() || o.totalAmount}
                </div>

                <ul style={{ marginTop: 6, paddingLeft: 20 }}>
                  {o.products.map((p, i) => (
                    <li key={i}>
                      {p.name} — {p.size}/{p.color} × {p.quantity} @ {p.unitPrice}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {!orders.length && (
              <div style={card}>No orders yet.</div>
            )}
          </div>
        )}
      </div>

      {/* Hover nav style */}
      <style>{`
        .nav-link {
          position: relative;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 6px 10px;
          border-radius: 6px;
          transition: all 0.3s ease;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0%;
          height: 2px;
          background: #3b82f6;
          transition: width 0.3s ease;
        }
        .nav-link:hover {
          color: #60a5fa;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </div>
  );
}

const card = {
  background: "#111827",
  padding: 20,
  borderRadius: 16,
  border: "1px solid #1f2937",
  boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 20px",
  borderRadius: 12,
  background: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(148,163,184,0.25)",
};

const headerTitle = {
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  color: "#f8fafc",
};

const nav = {
  display: "flex",
  gap: 16,
  alignItems: "center",
};

const signOutBtn = {
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "linear-gradient(135deg,#ef4444,#b91c1c)",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};
