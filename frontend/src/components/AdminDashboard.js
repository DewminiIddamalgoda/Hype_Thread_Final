// frontend/src/components/AdminDashboard.js
import React, { useEffect, useState } from "react";
import api from "../api/api";
import "./AdminDashboard.css";
import Nav from "../NavBar_Dev";

export default function AdminDashboard() {
  const [designs, setDesigns] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [showReport, setShowReport] = useState(false);
  const [reportData, setReportData] = useState(null);

  const fetchDesigns = async () => {
    try {
      const list = await api.getTShirts();
      setDesigns(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Failed to load designs:", err);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const fd = new FormData();
      fd.append("status", status);
      await api.updateTShirt(id, fd);
      // optimistic UI
      setDesigns((prev) =>
        prev.map((d) => (d._id === id ? { ...d, status } : d))
      );
      alert(`✅ Status updated to ${status}`);
    } catch (err) {
      console.error("Status update failed:", err);
      alert("❌ Failed to update status");
    }
  };

  const generateReport = async () => {
    try {
      const params = {};
      if (filterStatus !== "all") params.status = filterStatus;

      console.log("Generating report with params:", params);
      const data = await api.getCustomizationReport(params);
      console.log("Report data received:", data);
      
      if (!data || !data.stats) {
        throw new Error("Invalid report data received");
      }
      
      setReportData(data);
      setShowReport(true);
    } catch (err) {
      console.error("Report generation failed:", err);
      alert(`❌ Failed to generate report: ${err.message || "Unknown error"}`);
    }
  };

  const downloadReport = () => {
    if (!reportData) return;
    const csv = generateCSV(reportData.designs);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `customization-report-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateCSV = (designs) => {
    if (!designs || designs.length === 0) {
      return "Name,Status,Color,Size,Price,Created At\nNo data available";
    }
    
    const headers = ["Name", "Status", "Color", "Size", "Price", "Created At"];
    const rows = designs.map((d) => [
      `"${(d.name || "Untitled").replace(/"/g, '""')}"`,
      d.status || "pending",
      d.color || "N/A",
      d.sizeLabel || "N/A",
      d.price || 0,
      d.createdAt ? new Date(d.createdAt).toLocaleDateString() : "N/A",
    ]);
    return [headers, ...rows].map((row) => row.join(",")).join("\n");
  };

  const filteredDesigns = designs.filter((d) =>
    filterStatus === "all" ? true : d.status === filterStatus
  );

  return (
    <div className="admin-dashboard-container">
      <Nav />
      <main className="admin-dashboard-main">
        <div className="top-line" />
        <h1 className="dashboard-header">Admin Dashboard - Customization Management</h1>
        
        {/* Filter and Report Controls */}
        <div className="controls-section">
          <div className="filter-group">
            <label>Filter by Status:</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="declined">Declined</option>
            </select>
          </div>
          
          <button className="report-btn" onClick={generateReport}>
            📊 Generate Report
          </button>
          {reportData && (
            <button className="download-btn" onClick={downloadReport}>
              📥 Download CSV
            </button>
          )}
        </div>

        {/* Report Summary */}
        {showReport && reportData && (
          <div className="report-summary">
            <h3>Report Summary</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Total</span>
                <span className="stat-value">{reportData.stats.total}</span>
              </div>
              <div className="stat-card pending">
                <span className="stat-label">Pending</span>
                <span className="stat-value">{reportData.stats.pending}</span>
              </div>
              <div className="stat-card accepted">
                <span className="stat-label">Accepted</span>
                <span className="stat-value">{reportData.stats.accepted}</span>
              </div>
              <div className="stat-card declined">
                <span className="stat-label">Declined</span>
                <span className="stat-value">{reportData.stats.declined}</span>
              </div>
              <div className="stat-card revenue">
                <span className="stat-label">Revenue</span>
                <span className="stat-value">${reportData.stats.totalRevenue.toFixed(2)}</span>
              </div>
            </div>
            <button className="close-report" onClick={() => setShowReport(false)}>✕ Close Report</button>
          </div>
        )}

        <div className="design-grid">
        {filteredDesigns.map((item) => (
          <div className="design-card" key={item._id}>
            {item.frontTexturePath ? (
              <img src={item.frontTexturePath} alt="design" />
            ) : (
              <div className="placeholder">No Image</div>
            )}
            <div className="card-body">
              <div className="title">{item.name}</div>
              <div className={"status " + (item.status || "pending")}>
                {item.status || "pending"}
              </div>
              <div className="buttons">
                <button
                  className="accept"
                  onClick={() => updateStatus(item._id, "accepted")}
                >
                  Accept
                </button>
                <button
                  className="decline"
                  onClick={() => updateStatus(item._id, "declined")}
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        ))}
        {!filteredDesigns.length && <p className="empty-state">No designs found with the selected filter.</p>}
      </div>
      </main>
    </div>
  );
}
