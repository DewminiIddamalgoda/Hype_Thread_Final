import express from "express";
import Product from "../models_Dev/Note_Dev.js"; // your schema

const router = express.Router();

/**
 * Update stock by productId
 * @route PUT /api/inventory/:id
 * @body { "change": number }
 */
router.put("/:id", async (req, res) => {
  try {
    const { change } = req.body;

    if (typeof change !== "number") {
      return res.status(400).json({ error: "Change must be a number" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    product.stockQuantity = Math.max(product.stockQuantity + change, 0);
    await product.save();

    res.json({
      message: "Stock updated",
      id: product._id,
      newStock: product.stockQuantity,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update stock", details: error.message });
  }
});

/**
 * Initialize inventory (reset all stocks to 0)
 * @route POST /api/inventory/initialize
 */
router.post("/initialize", async (req, res) => {
  try {
    await Product.updateMany({}, { $set: { stockQuantity: 0 } });
    res.json({ message: "Inventory initialized (all stock = 0)" });
  } catch (error) {
    res.status(500).json({ error: "Failed to initialize inventory", details: error.message });
  }
});

/**
 * Get all inventory
 * @route GET /api/inventory
 */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch inventory", details: error.message });
  }
});

export default router;
