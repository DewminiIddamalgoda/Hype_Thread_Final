// index.js (server entry)
import express from "express";
import cors from "cors";
import path from "node:path";
import productRoutes_Dev from "./routes_Dev/notesRoutes_Dev.js";
import inventoryRoutes from "./routes_Dev/inventory.js"; // ensure this path exists and uses the same Product model
import { connectDB } from "./config_Dev/db_Dev.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

// Allow dev origins (adjust as needed)
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true
}));

app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API routes
app.use("/api/product", productRoutes_Dev);
app.use("/api/inventory", inventoryRoutes); // optional: only if inventory endpoints are used

app.listen(PORT, () => {
  console.log("Server started on PORT:", PORT);
});