import React, { useEffect, useRef, useState } from "react";
import { getSupplierHistoryApi } from "../../api/suppliers";
import { useParams, useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../pictures/logo.png";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function SupplierSHistory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getSupplierHistoryApi(id);
        setHistory(data?.history || null);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // ✅ Pie chart data
  const pieData = React.useMemo(() => {
    if (!history?.orders) return null;
    const productCounts = {};
    history.orders.forEach((o) =>
      o.products.forEach((p) => {
        productCounts[p.name] =
          (productCounts[p.name] || 0) + p.quantity;
      })
    );
    return {
      labels: Object.keys(productCounts),
      datasets: [
        {
          label: "Quantity",
          data: Object.values(productCounts),
          backgroundColor: [
            "#3b82f6",
            "#10b981",
            "#f59e0b",
            "#ef4444",
            "#8b5cf6",
          ],
        },
      ],
    };
  }, [history]);

  // ✅ Convert logo to base64
  const toDataURL = (url) =>
    fetch(url)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          })
      );

  // ✅ PDF Export
  const handleDownloadPDF = async () => {
    if (!history) return;
    const doc = new jsPDF("p", "pt", "a4");
    const pageW = doc.internal.pageSize.getWidth();
    const marginX = 40;

    doc.setFillColor(12, 18, 40);
    doc.rect(0, 0, pageW, 90, "F");

    try {
      const logoData = await toDataURL(logo);
      doc.addImage(logoData, "PNG", marginX, 18, 56, 56);
    } catch (e) {
      console.warn("Logo load failed", e);
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Hype Thread Pvt Ltd", marginX + 70, 36);
    doc.setFontSize(22);
    doc.text("Supplier History Report", marginX + 70, 62);

    autoTable(doc, {
      startY: 140,
      head: [["Order ID", "Status", "Total", "Products"]],
      body: history.orders.flatMap((o) => [
        [
          o._id.slice(-6).toUpperCase(),
          o.status,
          o.totalAmount,
          o.products.map(
            (p) =>
              `${p.name} (${p.size}/${p.color}) × ${p.quantity} @ ${p.unitPrice}`
          ).join("\n"),
        ],
      ]),
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
    });

    if (chartRef.current) {
      const chartImg = chartRef.current.toBase64Image();
      doc.addImage(chartImg, "PNG", pageW / 2 - 125, 400, 250, 200);
    }

    doc.save(
      `Supplier_History_${history.supplier?.name || "report"}.pdf`
    );
  };

  function signOut() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/";
  }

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

      {/* Back Button aligned properly */}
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
<div >
      <h1 style={{ marginbottom: 10, fontSize: "1.6rem", fontWeight: 700, color:"white" }}>
         History
          </h1>
          </div>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 40 }}>Loading...</div>
      ) : history ? (
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <section style={card}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>
              {history.supplier?.name}
            </div>
            <div>{history.supplier?.company}</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>
              Orders: {history.supplier?.totalOrders ?? 0} · Last Order:{" "}
              {history.supplier?.lastOrderDate
                ? new Date(history.supplier.lastOrderDate).toLocaleString()
                : "—"}
            </div>
          </section>

          <section style={{ display: "grid", gap: 12, marginTop: 20 }}>
            {history.orders?.map((o) => (
              <div key={o._id} style={card}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <b>#{o._id.slice(-6).toUpperCase()}</b> — {o.status}
                  </div>
                  <div>Total: {o.totalAmount}</div>
                </div>
                <ul style={{ marginTop: 8 }}>
                  {o.products.map((p, i) => (
                    <li key={i}>
                      {p.name} ({p.size}/{p.color}) × {p.quantity} @ {p.unitPrice}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {!history.orders?.length && <div style={card}>No orders yet.</div>}
          </section>

          {history.orders?.length > 0 && (
            <section style={{ marginTop: 40 }}>
              <h2 style={{ marginBottom: 16, fontWeight: "700",color:"white" }}>
                📊 Product Distribution
              </h2>
              <div
                style={{
                  background: "#111827",
                  padding: 24,
                  borderRadius: 12,
                  border: "1px solid #1f2937",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
                }}
              >
                <div style={{ width: 380, height: 380}}>
                  <Pie ref={chartRef} data={pieData} />
                </div>
              </div>
            </section>
          )}
        </div>
      ) : (
        <div style={{ textAlign: "center", marginTop: 40 }}>Not found</div>
      )}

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
  padding: 16,
  borderRadius: 12,
  border: "1px solid #1f2937",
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
