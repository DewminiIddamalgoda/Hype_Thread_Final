
import React, { useEffect, useRef, useState } from "react";
import Nav from "../adminNav/adminNav";
import { getTopSuppliersApi } from "../../api/suppliers";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import logo from "../pictures/logo.png";

export default function SupplierAnalytics() {
  const [top, setTop] = useState([]);
  const navigate = useNavigate();
  const chartRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { data } = await getTopSuppliersApi();
      setTop((data?.topSuppliers || []).slice(0, 3)); // only top 3
    })();
  }, []);

  const COLORS = ["#3B82F6", "#60A5FA", "#93C5FD"]; // blue palette

  // ✅ Download PDF with charts
  const handleDownloadPDF = async () => {
    const input = chartRef.current;
    if (!input) return;

    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "pt", "a4");
    const pageW = pdf.internal.pageSize.getWidth();

    // Header
    pdf.setFillColor(12, 18, 40); // navy background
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
      console.warn("Logo failed to load, skipping");
    }

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text("Hype Thread Pvt Ltd", 110, 32);

    pdf.setFontSize(22);
    pdf.text("Supplier Analytics Report", 110, 58);

    // Generated date
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Generated: ${new Date().toLocaleString()}`, pageW - 40, 78, {
      align: "right",
    });

    // Charts as image
    const imgW = pageW - 60;
    const imgH = (canvas.height * imgW) / canvas.width;
    pdf.addImage(imgData, "PNG", 30, 110, imgW, imgH);

    pdf.save(
      `Supplier_Analytics_Report_${new Date()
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
          padding: 24,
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
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700 ,color:"white" }}>
            📊 Supplier Analytics
          </h1>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                background: "transparent",
                color: "#3b82f6",
                border: "1px solid #3b82f6",
                padding: "8px 14px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ⬅ Back
            </button>
            <button
              onClick={handleDownloadPDF}
              style={{
                background: "#3b82f6",
                color: "white",
                padding: "8px 16px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ⬇ Download PDF
            </button>
          </div>
        </div>

        {/* Analytics Section */}
        <div ref={chartRef}>
          {/* Top Suppliers */}
          <section style={{ marginBottom: 30 }}>
            <h2 style={{ marginBottom: 16 , color: "red"}}>🏆 Top 3 Suppliers</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
              }}
            >
              {top.map((s, i) => (
                <div
                  key={s._id}
                  style={{
                    background: i === 0 ? "#1e3a8a" : "#111827", // highlight #1
                    color: i === 0 ? "white" : "inherit",
                    padding: 20,
                    borderRadius: 16,
                    border: "1px solid #1f2937",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
                    transform: i === 0 ? "scale(1.05)" : "scale(1)",
                    transition: "0.3s",
                  }}
                >
                  <div style={{ fontSize: 14, opacity: 0.8 }}>#{i + 1}</div>
                  <div style={{ fontWeight: 700, fontSize: "1.2rem" }}>
                    {s.name}
                  </div>
                  <div style={{ opacity: 0.8 }}>{s.company || "—"}</div>
                  <div style={{ marginTop: 10, fontSize: 14, color: "#60a5fa" }}>
                    📦 Orders: {s.totalOrders}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bar Chart */}
          <section style={{ marginBottom: 40 }}>
            <h2 style={{ marginBottom: 16, color: "red" }}>📊 Orders Comparison</h2>
            <div style={{ background: "#111827", padding: 20, borderRadius: 12 }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={top}>
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip />
                  <Bar dataKey="totalOrders" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Pie Chart */}
          <section style={{ marginBottom: 40 }}>
            <h2 style={{ marginBottom: 16, color: "red" }}>🥧 Orders Distribution</h2>
            <div style={{ background: "#111827", padding: 20, borderRadius: 12 }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={top}
                    dataKey="totalOrders"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {top.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Line Chart */}
          <section>
            <h2 style={{ marginBottom: 16 , color: "red"}}>📈 Trend Overview</h2>
            <div style={{ background: "#111827", padding: 20, borderRadius: 12 }}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={top}>
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="totalOrders"
                    stroke="#60A5FA"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
