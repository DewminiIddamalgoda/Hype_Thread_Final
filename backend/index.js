const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Import routers
const adminRouter = require("./adminRoute/adminRoutes");
const supplierRouter = require("./supplierRoute/supplierRoutes");
const communityRouter = require("./supplierRoute/communityRoute");

// Import additional routes for order management
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

dotenv.config();

const app = express();

// ---------- Middleware ----------
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);

// ---------- Health check ----------
app.get("/", (_req, res) => {
  res.status(200).json({ ok: true, message: "API is up and running 🚀" });
});

// ---------- Routes ----------
app.use("/Admins", adminRouter);
app.use("/Suppliers", supplierRouter);
app.use("/api/community", communityRouter);

// Additional order management routes
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler (keep last)
app.use((_req, res) =>
  res.status(404).json({ success: false, message: "Route not found" })
);

// ---------- DB + Server ----------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI not set in .env");
  process.exit(1);
}

mongoose.set("strictQuery", true);

(async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000, // fail fast with clearer error
    });
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err?.message || err);
    // Show extra diagnostics when DNS fails
    if (
      String(err?.message || "").includes("ENOTFOUND") ||
      String(err?.message || "").includes("getaddrinfo")
    ) {
      console.error(
        "ℹ️ Tips: Check cluster hostname in your URI, allow your IP in Atlas, and try flushing DNS or changing DNS (8.8.8.8/1.1.1.1)."
      );
    }
    process.exit(1);
  }
})();
