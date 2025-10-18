import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import tshirtRoutes from "./routes/tshirtRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./adminRoute/adminRoutes.js";
import supplierRoutes from "./supplierRoute/supplierRoutes.js";
import communityRoutes from "./supplierRoute/communityRoute.js";
import reviewRoutes from "./src/routes/reviewRoutes.js";
import ticketRoutes from "./src/routes/ticketRoutes.js";
import { UPLOAD_DIR } from "./middleware/upload.js";

dotenv.config();

const app = express();

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS
const corsOrigin = process.env.CORS_ORIGIN || "*";
app.use(cors({ origin: corsOrigin, credentials: true }));

// JSON for non-file routes
app.use(express.json({ limit: "2mb" }));

// Static serving of uploads
const uploadUrlPrefix = process.env.UPLOAD_URL_PREFIX || "/uploads";
app.use(uploadUrlPrefix, express.static(UPLOAD_DIR, { fallthrough: true }));

// Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

// API routes
app.use("/api/tshirts", tshirtRoutes);
app.use("/api/product", tshirtRoutes); // Alias for product route
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/admin", adminRoutes);
app.use("/Admins", adminRoutes); // Keep legacy route for compatibility
app.use("/Suppliers", supplierRoutes);

// Basic error handler (incl. Multer errors)
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  const msg = err?.message || "Server error";
  res.status(500).json({ success: false, message: msg });
});

// Start
const PORT = Number(process.env.PORT || 5000);

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📁 Serving uploads from ${UPLOAD_DIR} at ${uploadUrlPrefix}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err?.message);
    process.exit(1);
  }
})();
