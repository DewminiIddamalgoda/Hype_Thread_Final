import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    orderId: { type: String },
    subject: { type: String, enum: ["Delivery", "Product", "Payment", "Other"], required: true },
    message: { type: String, required: true },
    priority: { type: String, enum: ["normal", "high"], default: "normal" },
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
