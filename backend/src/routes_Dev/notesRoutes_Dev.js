import express from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct
} from "../controllers_Dev/notesController_Dev.js";

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// GET /api/product -> all products
router.get("/", getAllProducts);

// POST /api/product -> create with images
router.post("/", upload.array("images", 5), createProduct);

// PUT /api/product/:id -> update with optional new images
router.put("/:id", upload.array("images", 5), updateProduct);

// DELETE /api/product/:id
router.delete("/:id", deleteProduct);

export default router;
