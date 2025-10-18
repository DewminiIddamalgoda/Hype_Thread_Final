// // models/supplierModel.js
// const mongoose = require("mongoose");
// const { Schema } = mongoose;

// /* ================= Supplier Schema =================
//    A supplier provides products to the store.
//    We track supplier info and analytics.
// ===================================================== */
// const supplierSchema = new Schema(
//   {
//     // Basic supplier details
//     name: { type: String, required: true },
//     email: { type: String },
//     phone: { type: String },
//     company: { type: String },
//     address: { type: String },

//     // Categories supplied (optional)
//     categories: [{ type: String }], // e.g. ["T-shirt", "Hoodie"]

//     // Analytics fields
//     totalOrders: { type: Number, default: 0 },
//     lastOrderDate: { type: Date },
//     avgDeliveryTime: { type: Number, default: 0 }, // days
//     rating: { type: Number, min: 0, max: 5, default: 0 },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Supplier", supplierSchema);


import mongoose from "mongoose";
const { Schema } = mongoose;

/* ================= Supplier Schema =================
   A supplier provides products to the store.
   We track supplier info and analytics.
===================================================== */
const supplierSchema = new Schema(
  {
    // Basic supplier details
    name: { type: String, required: [true, "Supplier name is required."] },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format."],
    },

    phone: {
      type: String,
      trim: true,
      match: [/^\+?\d{7,15}$/, "Invalid phone number (7–15 digits)."],
    },

    company: { type: String, trim: true },
    address: { type: String, trim: true },

    // Categories supplied (optional)
    categories: [{ type: String }],

    // Analytics
    totalOrders: { type: Number, default: 0 },
    lastOrderDate: { type: Date },
    avgDeliveryTime: { type: Number, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Supplier", supplierSchema);
