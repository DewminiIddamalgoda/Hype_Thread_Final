// models/orderModel.js
import mongoose from "mongoose";
const { Schema } = mongoose;

/* ================= Order Schema =================
   Each order belongs to a supplier.
   Stores product details, total amount, and status.
================================================== */
const orderSchema = new Schema(
  {
    supplier: { type: Schema.Types.ObjectId, ref: "Supplier", required: true },

    // Products in the order
    products: [
      {
        name: String,
        brand: String,
        size: String,
        color: String,
        material: String,
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
      },
    ],

    totalAmount: { type: Number, required: true }, // auto-calculated
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    orderDate: { type: Date, default: Date.now },
    deliveryDate: { type: Date }, // when delivered
  },
  { timestamps: true }
);

export default mongoose.model("SupplierOrder", orderSchema);
