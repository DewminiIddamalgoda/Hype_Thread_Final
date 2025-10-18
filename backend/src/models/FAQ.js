import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: { type: String, trim: true, default: "How to use web app" },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("Faq", faqSchema); // creates "faqs"
