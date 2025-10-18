import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./ComplaintForm.css";

export default function ComplaintForm({ user }) {
  const [form, setForm] = useState({
    customerName: user?.name || "",
    email: user?.email || "",
    phone: "",
    orderId: "",
    subject: "Delivery",
    message: "",   // ✅ use message instead of description
    priority: "normal",
  });

  const [status, setStatus] = useState({ type: "idle", message: "" });

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Submitting…" });

    try {
      const res = await fetch("http://localhost:5000/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // ✅ send message, not description
      });

      if (!res.ok) throw new Error("Submission failed");

      setStatus({
        type: "success",
        message: "✅ Complaint submitted successfully!",
      });

      setForm({
        customerName: user?.name || "",
        email: user?.email || "",
        phone: "",
        orderId: "",
        subject: "Delivery",
        message: "",
        priority: "normal",
      });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  };

  return (
    <>
      <Header />
      <section className="complaint-page">
        <h1>Submit a Complaint</h1>
        <div className="complaint-form-section">
          <form className="complaint-form" onSubmit={submit}>
        <label>
          <span>Name *</span>
          <input
            name="customerName"
            value={form.customerName}
            onChange={update}
            required
            placeholder="Enter your full name"
          />
        </label>

        <label>
          <span>Email *</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            required
            placeholder="Enter your email address"
          />
        </label>

        <label>
          <span>Phone</span>
          <input 
            name="phone" 
            value={form.phone} 
            onChange={update}
            placeholder="Enter your phone number"
          />
        </label>

        <label>
          <span>Order ID</span>
          <input 
            name="orderId" 
            value={form.orderId} 
            onChange={update}
            placeholder="Enter your order ID"
          />
        </label>

        <label className="full">
          <span>Subject *</span>
          <select
            name="subject"
            value={form.subject}
            onChange={update}
            required
          >
            {["Delivery", "Product", "Payment", "Other"].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="full">
          <span>Message *</span>
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={update}
            required
            placeholder="Describe your complaint in detail..."
          />
        </label>

        <label className="full">
          <span>Priority</span>
          <select name="priority" value={form.priority} onChange={update}>
            <option value="normal">Normal</option>
            <option value="high">High</option>
          </select>
        </label>

            <button 
              type="submit" 
              disabled={status.type === "loading"}
              className="submit-complaint-button"
            >
              {status.type === "loading" ? "Submitting…" : "🚨 Submit Complaint"}
            </button>

            {status.type !== "idle" && (
              <p className={`complaint-status ${status.type}`}>{status.message}</p>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
