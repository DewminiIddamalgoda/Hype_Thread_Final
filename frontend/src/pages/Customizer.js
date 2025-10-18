
// frontend/src/pages/Customizer.js
import React, { useRef, useState } from "react";
// If your project has path alias "@", keep this:
import HeaderNav from "@/components/HeaderNav";
// If not, switch to: import HeaderNav from "../components/HeaderNav";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import "./customizer-export.css";

export default function Customizer() {
  const exportRef = useRef(null);

  // Demo state (replace with your actual customizer state/store)
  const [designName, setDesignName] = useState("My Custom Tee");
  const [customerName, setCustomerName] = useState("Customer");
  const [teeColor, setTeeColor] = useState("#1f2937");
  const [frontText, setFrontText] = useState("Your Design Preview Goes Here");
  const [frontImage, setFrontImage] = useState(null); // optional overlay image

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setFrontImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDownloadPdf = async () => {
    const el = exportRef.current;
    if (!el) return;

    // Render DOM to canvas
    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });

    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const margin = 28;

    // Fit image within the page while preserving aspect ratio
    const targetW = pageW - margin * 2;
    const targetH = (canvas.height * targetW) / canvas.width;

    let drawW = targetW;
    let drawH = targetH;
    if (targetH > pageH - margin * 2) {
      const r = (pageH - margin * 2) / targetH;
      drawW = targetW * r;
      drawH = targetH * r;
    }

    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2 - 10;

    // Header text
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("Hype Thread — Custom T-Shirt", margin, margin);

    // Meta text
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    pdf.text(`Design: ${designName}`, margin, margin + 18);
    pdf.text(`Customer: ${customerName}`, margin, margin + 34);
    pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, margin + 50);

    // Image
    pdf.addImage(imgData, "PNG", x, y + 40, drawW, drawH, "", "FAST");

    // Footer
    pdf.setFontSize(9);
    pdf.setTextColor("#6b7280");
    pdf.text("© Hype Thread", pageW - margin - 70, pageH - margin);

    pdf.save(`HypeThread_${designName.replace(/\s+/g, "_")}.pdf`);
  };

  return (
    <>
      <HeaderNav />

      <div className="customizer-shell">
        {/* Toolbar */}
        <div className="customizer-toolbar">
          <h2 className="title">T-Shirt Customizer</h2>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="download-btn" onClick={handleDownloadPdf}>
              ⬇️ Download PDF
            </button>
          </div>
        </div>

        {/* Controls (demo – connect to your real state/actions) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: 14,
            }}
          >
            <label style={{ display: "block", color: "#cbd5e1", marginBottom: 8 }}>
              Design name
            </label>
            <input
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              placeholder="Design name"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                color: "#e5e7eb",
                marginBottom: 12,
              }}
            />

            <label style={{ display: "block", color: "#cbd5e1", marginBottom: 8 }}>
              Customer
            </label>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer name"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                color: "#e5e7eb",
                marginBottom: 12,
              }}
            />

            <label style={{ display: "block", color: "#cbd5e1", marginBottom: 8 }}>
              Tee color
            </label>
            <input
              type="color"
              value={teeColor}
              onChange={(e) => setTeeColor(e.target.value)}
              style={{
                width: "100%",
                height: 40,
                padding: 0,
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "transparent",
                marginBottom: 12,
              }}
            />

            <label style={{ display: "block", color: "#cbd5e1", marginBottom: 8 }}>
              Front text
            </label>
            <input
              value={frontText}
              onChange={(e) => setFrontText(e.target.value)}
              placeholder="Front text"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                color: "#e5e7eb",
                marginBottom: 12,
              }}
            />

            <label style={{ display: "block", color: "#cbd5e1", marginBottom: 8 }}>
              Overlay image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              style={{ color: "#94a3b8", marginBottom: 8 }}
            />
          </div>

          {/* PREVIEW AREA (captured to PDF) */}
          <div className="preview-card" ref={exportRef} id="designExportArea">
            <div className="tee" style={{ minHeight: 380 }}>
              <div
                className="tee-body"
                style={{
                  width: 300,
                  height: 360,
                  background: teeColor,
                  position: "relative",
                  borderRadius: 20,
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)",
                }}
              >
                {/* Text area */}
                <div
                  className="tee-art"
                  style={{
                    position: "absolute",
                    left: 24,
                    right: 24,
                    top: 24,
                    bottom: 24,
                    borderRadius: 12,
                    border: "1px dashed rgba(255,255,255,0.18)",
                    display: "grid",
                    placeItems: "center",
                    color: "#e5e7eb",
                    padding: 12,
                    textAlign: "center",
                    fontWeight: 700,
                  }}
                >
                  {frontText}
                </div>

                {/* Optional overlay image */}
                {frontImage && (
                  <img
                    src={frontImage}
                    alt="overlay"
                    style={{
                      position: "absolute",
                      left: 40,
                      right: 40,
                      top: 80,
                      bottom: 80,
                      objectFit: "contain",
                      borderRadius: 8,
                      pointerEvents: "none",
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Add your real layer controls, color pickers, uploaders, etc. */}
      </div>
    </>
  );
}