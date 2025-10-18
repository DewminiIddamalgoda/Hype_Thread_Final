

// supplierRoute/supplierRoutes.js
import express from "express";
import jwt from "jsonwebtoken";
const router = express.Router();

import {
  getAllSuppliers,
  addSupplier,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
  placeOrder,
  getOrdersBySupplier,
  updateOrderStatus,
  getSupplierHistory,
  supplierPerformance,
  loginSupplier,
  myProfile,
} from "../supplierControllers/supplierController.js"; // 🔁 adjust path if your controller lives elsewhere

/* Simple JWT auth for suppliers */
function requireSupplierAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const [scheme, token] = auth.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ success: false, message: "Missing or invalid token" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_change_me");
    if (payload.role !== "supplier") {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
}

/* ===== Auth ===== */
router.post("/login", loginSupplier);
router.get("/me", requireSupplierAuth, myProfile);

/* =============== SUPPLIER CRUD =============== */
router.get("/", getAllSuppliers);
router.post("/add", addSupplier);
router.get("/:id", getSupplierById);
router.put("/:id", updateSupplier);
router.delete("/:id", deleteSupplier);

/* =============== ORDERS =============== */
router.post("/:id/orders", placeOrder);            // Place new order
router.get("/:id/orders", getOrdersBySupplier);    // Get supplier's orders
router.put("/orders/:orderId", updateOrderStatus); // Update order status

/* =============== HISTORY =============== */
router.get("/:id/history", getSupplierHistory);    // Full supplier history

/* =============== ANALYTICS =============== */
router.get("/analytics/performance", supplierPerformance);

export default router;
