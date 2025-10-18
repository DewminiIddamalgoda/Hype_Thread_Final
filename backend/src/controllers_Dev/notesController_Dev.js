import Product from "../models_Dev/Note_Dev.js";
import fs from "node:fs";
import path from "node:path";

// Get all products
export async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error in getAllProducts controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Create a new product
export async function createProduct(req, res) {
  try {
    const {
      name, description, category, subCategory,
      sizes, colors, material, brand,
      price, discountPrice, currency, stockQuantity,
      videoUrl, rating, reviewsCount, tags
    } = req.body;

    const images = Array.isArray(req.files) && req.files.length
      ? req.files.map(f => `/uploads/${f.filename}`)
      : [];

    const newProduct = new Product({
      name, description, category, subCategory,
      sizes, colors, material, brand,
      price, discountPrice, currency, stockQuantity,
      images, videoUrl, rating, reviewsCount, tags
    });

    await newProduct.save();
    res.status(201).json({ message: "Product created successfully", product: newProduct });
  } catch (error) {
    console.error("Error in createProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Update product by ID
export async function updateProduct(req, res) {
  try {
    const images = Array.isArray(req.files) && req.files.length
      ? req.files.map(f => `/uploads/${f.filename}`)
      : (req.body.images || []);

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, images },
      { new: true } // return the updated doc
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Error in updateProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Delete product by ID
export async function deleteProduct(req, res) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });

    if (Array.isArray(deletedProduct.images) && deletedProduct.images.length) {
      for (const imgPath of deletedProduct.images) {
        const rel = imgPath.startsWith("/") ? imgPath.slice(1) : imgPath;
        const abs = path.join(process.cwd(), rel);
        try {
          if (fs.existsSync(abs)) fs.unlinkSync(abs);
        } catch (e) {
          console.error("Failed to remove file:", abs, e);
        }
      }
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error in deleteProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
