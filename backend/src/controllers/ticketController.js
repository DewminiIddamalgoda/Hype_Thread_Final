import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";

/* ---------------- SIMPLE ---------------- */
export const createTicket = async (req, res) => {
  try {
    const { customerRef, ...rest } = req.body;
    const payload = { ...rest };
    if (customerRef && customerRef.trim() !== "") payload.customerRef = customerRef;

    const ticket = new Ticket(payload);
    await ticket.save();
    res.status(201).json(ticket);
  } catch (err) {
    console.error("createTicket error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getUserTickets = async (req, res) => {
  try {
    const { userId } = req.params;
    const tickets = await Ticket.find({ customerRef: userId }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    console.error("getUserTickets error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getAllTickets = async (_req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    console.error("getAllTickets error:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ---------------- ADVANCED ---------------- */
export const createTicketAdvanced = async (req, res) => {
  try {
    const { customerRef, name, email, phone, orderId, subject, description, category, priority } =
      req.body;

    if (!subject || !description) {
      return res.status(400).json({ message: "subject and description are required" });
    }

    const payload = { name, email, phone, orderId, subject, description, category, priority };
    if (customerRef && customerRef.trim() !== "") payload.customerRef = customerRef;

    const ticket = await Ticket.create(payload);
    res.status(201).json(ticket);
  } catch (err) {
    console.error("createTicketAdvanced error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTickets = async (req, res) => {
  try {
    const { customerRef, status, page = 1, limit = 10, q } = req.query;

    const filter = {};
    if (customerRef) filter.customerRef = customerRef;
    if (status) filter.status = status;

    let query = Ticket.find(filter).sort({ createdAt: -1 });

    if (q && q.trim()) {
      const rx = new RegExp(q.trim(), "i");
      query = query.find({ $or: [{ subject: rx }, { description: rx }] });
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      query.skip(skip).limit(Number(limit)),
      Ticket.countDocuments(filter),
    ]);

    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    console.error("getTickets error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* ---------------- GET TICKET BY ID ---------------- */
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Fix: validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ticket ID format" });
    }

    const ticket = await Ticket.findById(id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
  } catch (err) {
    console.error("getTicketById error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* ---------------- UPDATE TICKET ---------------- */
export const updateTicket = async (req, res) => {
  try {
    const { status, reply } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ticket ID format" });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    if (status) {
      if (!["open", "resolved"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      ticket.status = status;
    }

    if (reply && reply.message) {
      ticket.replies.push({
        author: reply.author === "customer" ? "customer" : "admin",
        message: reply.message,
      });
    }

    await ticket.save();
    res.json(ticket);
  } catch (err) {
    console.error("updateTicket error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* ---------------- DELETE TICKET ---------------- */
export const deleteTicket = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ticket ID format" });
    }

    const deleted = await Ticket.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Ticket not found" });
    res.json({ message: "Ticket deleted" });
  } catch (err) {
    console.error("deleteTicket error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* ---------------- SUMMARY REPORT ---------------- */
export const getTicketSummary = async (_req, res) => {
  try {
    const summary = await Ticket.aggregate([
      { $group: { _id: "$subject", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json(summary);
  } catch (err) {
    console.error("getTicketSummary error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
