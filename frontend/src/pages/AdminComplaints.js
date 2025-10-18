// src/pages/AdminComplaints.js
import React, { useEffect, useState, useRef } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import Nav from "../NavBar_Dev";
import "./AdminComplaints.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

export default function AdminComplaints() {
  const [tickets, setTickets] = useState([]);
  const [summary, setSummary] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const chartRef = useRef(null);

  const loadTickets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets", {
        params: search ? { subject: search } : {},
      });
      setTickets(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setTickets([]);
    }
  };

  const loadSummary = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tickets/summary");
      setSummary(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setSummary([]);
    }
  };

  useEffect(() => {
    loadTickets();
    loadSummary();
  }, [search]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);
      setTickets((prev) => prev.filter((t) => t._id !== id));
      loadSummary();
    } catch (err) {
      console.error("Failed to delete complaint:", err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    if (loading) return; // Prevent multiple clicks
    
    try {
      setLoading(true);
      console.log("Updating status:", { id, status }); // Debug log
      
      const res = await axios.put(`http://localhost:5000/api/tickets/${id}/status`, { status });
      console.log("Status update response:", res.data); // Debug log
      
      setTickets((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status: res.data.status } : t))
      );
      
      // Show success message
      alert(`✅ Status updated to ${status} successfully!`);
    } catch (err) {
      console.error("Failed to update status:", err);
      console.error("Error details:", err.response?.data); // More detailed error
      alert(`❌ Failed to update status: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: summary.map((s) => s.subject),
    datasets: [
      {
        label: "Complaints (%)",
        data: summary.map((s) => s.percentage),
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)",
          "rgba(168, 85, 247, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(251, 191, 36, 0.8)",
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(168, 85, 247, 1)",
          "rgba(16, 185, 129, 1)",
          "rgba(251, 191, 36, 1)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      title: { 
        display: true, 
        text: "Complaints by Subject (%)",
        color: "#1e293b",
        font: { size: 16, weight: "bold" },
        padding: { bottom: 20 }
      },
      datalabels: {
        anchor: "end",
        align: "top",
        formatter: (val) => val + "%",
        color: "#1e293b",
        font: { weight: "bold", size: 13 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { 
          callback: (value) => value + "%",
          color: "#475569",
          font: { size: 12 }
        },
        grid: {
          color: "rgba(148, 163, 184, 0.2)",
        },
      },
      x: {
        ticks: {
          color: "#475569",
          font: { size: 12 }
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="admin-complaints-container">
      <Nav />
      <main className="admin-complaints-main">
        <div className="top-line" />
        <h1 className="complaints-header">Admin – Complaint Handling</h1>

        {/* Filter/Search Box */}
        <div className="filter-box">
          <label className="filter-label">Filter by Subject:</label>
          <select
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="filter-select"
          >
            <option value="">All</option>
            <option value="Delivery">Delivery</option>
            <option value="Product">Product</option>
            <option value="Payment">Payment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Chart */}
        <div className="chart-container" ref={chartRef}>
          {summary.length > 0 ? (
            <Bar data={chartData} options={chartOptions} />
          ) : (
            <p className="empty-chart">No complaint data yet.</p>
          )}
        </div>

        {/* Complaints List */}
        <div className="complaints-list">
          {tickets.length > 0 ? (
            tickets.map((c) => (
              <div key={c._id} className="complaint-card">
                <div className="complaint-header">
                  <h3 className="customer-name">{c.customerName || "Anonymous"}</h3>
                  <span className={`status-badge ${(c.status || "Open").toLowerCase()}`}>
                    {c.status || "Open"}
                  </span>
                </div>
                
                <div className="complaint-details">
                  {c.email && <p><strong>Email:</strong> {c.email}</p>}
                  {c.phone && <p><strong>Phone:</strong> {c.phone}</p>}
                  <p><strong>Subject:</strong> <span className="subject-tag">{c.subject}</span></p>
                  {c.message && <p className="message-text">{c.message}</p>}
                </div>

                <div className="complaint-actions">
                  <button
                    className="btn-resolved"
                    onClick={() => handleStatusUpdate(c._id, "Resolved")}
                    disabled={loading}
                  >
                    {loading ? "Updating..." : "Mark Resolved"}
                  </button>
                  <button
                    className="btn-open"
                    onClick={() => handleStatusUpdate(c._id, "Open")}
                    disabled={loading}
                  >
                    {loading ? "Updating..." : "Mark Open"}
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(c._id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-state">No complaints found.</p>
          )}
        </div>
      </main>
    </div>
  );
}
