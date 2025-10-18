import React, { useEffect, useRef, useState } from "react";
import Nav from "../adminNav/adminNav";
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

export default function SupplierHistory() {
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

  // ✅ Pie chart data (product distribution)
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

    // Header band
    doc.setFillColor(12, 18, 40);
    doc.rect(0, 0, pageW, 90, "F");

    // Logo
    try {
      const logoData = await toDataURL(logo);
      doc.addImage(logoData, "PNG", marginX, 18, 56, 56);
    } catch (e) {
      console.warn("Logo load failed", e);
    }

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Hype Thread Pvt Ltd", marginX + 70, 36);
    doc.setFontSize(22);
    doc.text("Supplier History Report", marginX + 70, 62);

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0); // ✅ Black color for the date text
    doc.text(`Generated: ${new Date().toLocaleString()}`, marginX, 108); // get the current date and time

    // Divider
    doc.setDrawColor(200);
    doc.line(marginX, 120, pageW - marginX, 120);

    // Supplier Info
    doc.setTextColor(33, 37, 41);
    doc.setFontSize(12);
    doc.text(`Supplier: ${history.supplier?.name || "—"}`, marginX, 140);
    doc.text(`Company: ${history.supplier?.company || "—"}`, marginX, 160);
    doc.text(
      `Orders: ${history.supplier?.totalOrders ?? 0}`,
      marginX,
      180
    );

    // Orders Table with line items
    const rows = [];
    history.orders?.forEach((o) => {
      rows.push([
        o._id.slice(-6).toUpperCase(),
        o.status,
        o.totalAmount,
        "", // blank for product line items
      ]);
      o.products.forEach((p) => {
        rows.push([
          "",
          "",
          "",
          `${p.name} (${p.size}/${p.color}) × ${p.quantity} @ ${p.unitPrice}`,
        ]);
      });
    });

    autoTable(doc, {
      startY: 200,
      head: [["Order ID", "Status", "Total", "Products"]],
      body: rows,
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      styles: { fontSize: 9, cellPadding: 5, valign: "top" },
      margin: { left: marginX, right: marginX },
    });

    // Pie chart
    if (chartRef.current) {
      const chartImg = chartRef.current.toBase64Image();
      const y = doc.lastAutoTable?.finalY
        ? doc.lastAutoTable.finalY + 40
        : 300;
      doc.addImage(chartImg, "PNG", pageW / 2 - 125, y, 250, 200);
      doc.setFontSize(12);
      doc.text("Product Distribution", pageW / 2, y - 10, {
        align: "center",
      });
    }

    // Footer
    const pageH = doc.internal.pageSize.getHeight();
    doc.setDrawColor(220);
    doc.line(marginX, pageH - 40, pageW - marginX, pageH - 40);
    doc.setFontSize(9);
    doc.setTextColor(90, 96, 110);
    doc.text("Hype Thread • Supplier History Report", marginX, pageH - 22);
    doc.text(
      `Page ${doc.internal.getNumberOfPages()}`,
      pageW - marginX,
      pageH - 22,
      { align: "right" }
    );

    doc.save(
      `Supplier_History_${history.supplier?.name || "report"}.pdf`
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
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Heading + Back + PDF Export */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0  , color: "white"}}>Supplier History</h1>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={handleDownloadPDF}
              style={{
                background: "#10b981",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              ⬇ History Report
            </button>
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
        </div>

        {loading ? (
          "Loading..."
        ) : history ? (
          <>
            <section style={card}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>
                {history.supplier?.name}
              </div>
              <div>{history.supplier?.company}</div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>
                Orders: {history.supplier?.totalOrders ?? 0} · Last
                Order:{" "}
                {history.supplier?.lastOrderDate
                  ? new Date(
                      history.supplier.lastOrderDate
                    ).toLocaleString()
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
                        {p.name} ({p.size}/{p.color}) × {p.quantity} @{" "}
                        {p.unitPrice}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {!history.orders?.length && (
                <div style={card}>No orders yet.</div>
              )}
            </section>

            {/* Pie Chart */}
            
{history.orders?.length > 0 && (
  <section style={{ marginTop: 40 }}>
    <h2 style={{ marginBottom: 16, fontWeight: "700", color: "white" }}>📊 Product Distribution</h2>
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
      <div style={{ width: 380, height: 380 }}>
        <Pie
          ref={chartRef}
          data={pieData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: { color: "red", font: { size: 12 } },
              },
              title: {
                display: true,
                text: "Top Products by Quantity",
                color: "red",
                font: { size: 14, weight: "bold" },
              },
            },
          }}
        />
      </div>
    </div>
  </section>
)}

          </>
        ) : (
          <div>Not found</div>
        )}
      </div>
    </div>
  );
}

const card = {
  background: "#111827",
  padding: 16,
  borderRadius: 12,
  border: "1px solid #1f2937",
};
