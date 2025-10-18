// backend/src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import reviewRoutes from "./routes/reviewRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";

dotenv.config();
const app = express();

// 🔹 Enable CORS (allow frontend on localhost:3000)
app.use(cors({ origin: "http://localhost:3000" }));

// 🔹 Increase JSON & URL-encoded body size limit
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

// API routes
app.use("/api/reviews", reviewRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/tickets", ticketRoutes);

// 404 fallback for unknown API routes
app.use("/api", (_req, res) => res.status(404).json({ message: "Not found" }));

// 🔹 Connect DB + start server
const startServer = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      throw new Error("Missing MONGO_URI in .env file");
    }

    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
