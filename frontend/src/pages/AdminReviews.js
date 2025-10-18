// src/pages/AdminReviews.js
import React, { useEffect, useState, useRef } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import { Api } from "../lib/api.js";
import Nav from "../NavBar_Dev";
import "./AdminReviews.css";

// Register chart.js modules + plugin
ChartJS.register(ArcElement, Title, Tooltip, Legend, ChartDataLabels);

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const chartRef = useRef(null);

  async function loadReviews() {
    try {
      setLoading(true);
      const data = await Api.getReviews();
      setReviews(data || []);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoading(false);
    }
  }

  async function loadRatings() {
    try {
      const res = await axios.get("http://localhost:5000/api/reviews/ratings-report");
      setRatings(res.data || []);
    } catch (err) {
      console.error("Failed to load ratings report:", err);
    }
  }

  async function reloadData() {
    await loadReviews();
    await loadRatings();
  }

  useEffect(() => {
    reloadData();
  }, []);

  // ✅ Delete review (admin side)
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await Api.deleteReview(id);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      loadRatings(); // refresh chart
    } catch (err) {
      alert("Failed to delete review.");
      console.error(err);
    }
  }

  // total count for percentage calculation
  const total = ratings.reduce((sum, r) => sum + r.count, 0);

  const chartData = {
    labels: ratings.map((r) => `${Number(r._id)} ⭐`),
    datasets: [
      {
        label: "Number of Reviews",
        data: ratings.map((r) => r.count),
        backgroundColor: [
          "rgba(239, 68, 68, 0.8)",
          "rgba(251, 191, 36, 0.8)",
          "rgba(59, 130, 246, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(168, 85, 247, 0.8)",
        ],
        borderColor: [
          "rgba(239, 68, 68, 1)",
          "rgba(251, 191, 36, 1)",
          "rgba(59, 130, 246, 1)",
          "rgba(16, 185, 129, 1)",
          "rgba(168, 85, 247, 1)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { 
        position: "top",
        labels: {
          color: "#1e293b",
          font: { size: 13, weight: "600" },
          padding: 15
        }
      },
      title: { 
        display: true, 
        text: "Customer Review Ratings Distribution",
        color: "#1e293b",
        font: { size: 16, weight: "bold" },
        padding: { bottom: 20 }
      },
      datalabels: {
        formatter: (value) => {
          const percentage = ((value / total) * 100).toFixed(1);
          return percentage + "%";
        },
        color: "#fff",
        font: { weight: "bold", size: 14 },
      },
    },
  };

  // Export PDF (chart + reviews)
  const downloadPDF = async () => {
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.setFontSize(16);
    pdf.text("Customer Review Ratings Report", 20, 20);

    if (chartRef.current) {
      const canvas = await html2canvas(chartRef.current);
      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(imgData, "PNG", 20, 30, 170, 90);
    }

    let y = 130;
    pdf.setFontSize(14);
    pdf.text("Customer Reviews:", 20, y);
    y += 10;

    pdf.setFontSize(11);
    reviews.forEach((r, i) => {
      if (y > 270) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(`${i + 1}. ${r.customerName} – Rating: ${r.rating}/5`, 20, y);
      y += 6;
      if (r.comment) {
        pdf.text(`   Comment: ${r.comment}`, 20, y);
        y += 6;
      }
      y += 4;
    });

    pdf.save("review-report.pdf");
  };

  return (
    <div className="admin-reviews-container">
      <Nav />
      <main className="admin-reviews-main">
        <div className="top-line" />
        <h1 className="reviews-header">Admin – All Reviews</h1>

        {/* 📊 Pie chart with percentages */}
        <div className="chart-wrapper" ref={chartRef}>
          {ratings.length > 0 ? (
            <Pie data={chartData} options={chartOptions} />
          ) : (
            <p className="empty-chart">No rating data yet.</p>
          )}
        </div>

        {/* Export PDF Button */}
        <div className="export-section">
          <button className="btn-export" onClick={downloadPDF}>
            Download PDF (Chart + Reviews)
          </button>
        </div>

        {/* Reviews list */}
        <div className="reviews-list">
          {loading ? (
            <p className="loading-state">Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="empty-state">No reviews submitted yet.</p>
          ) : (
            reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <h3 className="customer-name">{review.customerName}</h3>
                  <div className="rating-display">
                    {"⭐".repeat(review.rating)}
                    <span className="rating-number">{review.rating}/5</span>
                  </div>
                </div>
                
                <div className="review-details">
                  <p><strong>Order ID:</strong> <span className="order-id">{review.orderId}</span></p>
                  {review.comment && <p className="comment-text">{review.comment}</p>}
                </div>

                <div className="review-actions">
                  <button
                    className="btn-delete-review"
                    onClick={() => handleDelete(review._id)}
                  >
                    Delete Review
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
