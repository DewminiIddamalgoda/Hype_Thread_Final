// src/routes/ticketRoutes.js
import express from "express";
import Ticket from "../models/Ticket.js";

const router = express.Router();

// ✅ Submit complaint
router.post("/", async (req, res) => {
  try {
    const {
      customerName,
      name,
      email,
      phone,
      orderId,
      subject,
      description,
      message,
      priority,
    } = req.body;

    const ticket = new Ticket({
      customerName: customerName || name || "Anonymous",
      email,
      phone,
      orderId,
      subject,
      message: message || description,
      priority: priority || "normal",
    });

    await ticket.save();
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Get complaints (filter by subject OR email)
router.get("/", async (req, res) => {
  try {
    const { subject, email } = req.query;
    const filter = {};
    if (subject) filter.subject = subject;
    if (email) filter.email = email;

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Complaints summary (for admin chart)
router.get("/summary", async (_req, res) => {
  try {
    const summary = await Ticket.aggregate([
      { $group: { _id: "$subject", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const total = summary.reduce((sum, s) => sum + s.count, 0);
    const withPercentages = summary.map((s) => ({
      subject: s._id,
      count: s.count,
      percentage: total > 0 ? ((s.count / total) * 100).toFixed(1) : "0.0",
    }));

    res.json(withPercentages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete complaint
router.delete("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Complaint not found" });
    res.json({ message: "Complaint deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get complaints (filter by subject or email)
router.get("/", async (req, res) => {
  try {
    const { subject, email } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (email) filter.email = email;   // ✅ filter complaints by email

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update complaint (by ID)
router.put("/:id", async (req, res) => {
  try {
    const {
      subject,
      message,
      description,
      priority,
    } = req.body;

    const update = {
      subject,
      message: message || description, // ✅ map description if frontend sends it
      priority: priority || "normal",
    };

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true }
    );

    if (!ticket) return res.status(404).json({ error: "Complaint not found" });
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// ✅ Delete complaint (by ID)
router.delete("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Complaint not found" });
    res.json({ message: "Complaint deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update complaint status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Open", "Resolved"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!ticket) return res.status(404).json({ error: "Complaint not found" });

    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tickets/:id/status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!ticket) return res.status(404).json({ error: "Complaint not found" });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;



