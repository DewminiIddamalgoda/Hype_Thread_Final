// const express = require("express");
// const {
//   getAllAdmins,
//   addAdmins,
//   getById,
//   updateAdmin,
//   deleteAdmin,
//   loginAdmin,
// } = require("../adminControllers/adminController"); // adjust path if needed

// const router = express.Router();

// // GET    /Admins
// router.get("/", getAllAdmins);

// // POST   /Admins/add
// router.post("/add", addAdmins);

// // GET    /Admins/:id
// router.get("/:id", getById);

// // PUT    /Admins/:id
// router.put("/:id", updateAdmin);

// // DELETE /Admins/:id
// router.delete("/:id", deleteAdmin);

// // POST   /Admins/login
// router.post("/login", loginAdmin);

// module.exports = router;


import express from "express";
import {
  getAllAdmins,
  addAdmins,
  getById,
  updateAdmin,
  deleteAdmin,
  loginAdmin,
} from "../adminControllers/adminController.js";
import Admin from "../adminModel/adminModel.js";
import Order from "../models/orderModel.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.get("/", getAllAdmins);
router.post("/add", addAdmins);
router.post("/login", loginAdmin);

// Profile (requires token) - must come before /:id
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).lean();
    if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
    res.json({ success: true, admin });
  } catch (e) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Order management endpoints - must come before /:id routes
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Failed to fetch orders" });
  }
});

router.put("/orders/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    res.json({ success: true, data: order });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ success: false, message: "Failed to update order status" });
  }
});

// Admin CRUD routes with :id parameter - must come AFTER specific routes
router.get("/:id", getById);
router.put("/:id", updateAdmin);
router.delete("/:id", deleteAdmin);

export default router;
