// // const TShirt = require('../models/TShirt');
// // const path = require('path');

// // exports.getTShirts = async (req, res) => {
// //   try {
// //     const list = await TShirt.find().sort({ createdAt: -1 });
// //     res.json(list);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // };

// // exports.createTShirt = async (req, res) => {
// //   try {
// //     const { name, color, sizeLabel, scale, frontText, backText, frontTextStyle, backTextStyle } = req.body;
// //     const data = { name, color, sizeLabel, scale: parseFloat(scale) || 1, frontText, backText };

// //     if (frontTextStyle) data.frontTextStyle = JSON.parse(frontTextStyle);
// //     if (backTextStyle) data.backTextStyle = JSON.parse(backTextStyle);

// //     if (req.files) {
// //       if (req.files.frontTexture && req.files.frontTexture[0]) {
// //         data.frontTexturePath = '/' + (process.env.UPLOAD_PATH || 'uploads') + '/' + req.files.frontTexture[0].filename;
// //       }
// //       if (req.files.backTexture && req.files.backTexture[0]) {
// //         data.backTexturePath = '/' + (process.env.UPLOAD_PATH || 'uploads') + '/' + req.files.backTexture[0].filename;
// //       }
// //     }

// //     const tshirt = new TShirt(data);
// //     await tshirt.save();
// //     res.status(201).json(tshirt);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: err.message });
// //   }
// // };

// // exports.updateTShirt = async (req, res) => {
// //   try {
// //     const { id } = req.params;
// //     const updates = { ...req.body };
// //     if (updates.frontTextStyle) updates.frontTextStyle = JSON.parse(updates.frontTextStyle);
// //     if (updates.backTextStyle) updates.backTextStyle = JSON.parse(updates.backTextStyle);
// //     updates.scale = updates.scale ? parseFloat(updates.scale) : undefined;

// //     if (req.files) {
// //       if (req.files.frontTexture && req.files.frontTexture[0]) {
// //         updates.frontTexturePath = '/' + (process.env.UPLOAD_PATH || 'uploads') + '/' + req.files.frontTexture[0].filename;
// //       }
// //       if (req.files.backTexture && req.files.backTexture[0]) {
// //         updates.backTexturePath = '/' + (process.env.UPLOAD_PATH || 'uploads') + '/' + req.files.backTexture[0].filename;
// //       }
// //     }

// //     const updated = await TShirt.findByIdAndUpdate(id, updates, { new: true });
// //     res.json(updated);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // };

// // exports.deleteTShirt = async (req, res) => {
// //   try {
// //     await TShirt.findByIdAndDelete(req.params.id);
// //     res.json({ message: 'Deleted' });
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // };

// import TShirt from "../models/TShirt.js";
// import path from "path";

// // GET /api/tshirts
// export const getTShirts = async (_req, res) => {
//   try {
//     const items = await TShirt.find().sort({ createdAt: -0 });
//     res.json({ success: true, items });
//   } catch (err) {
//     console.error("getTShirts error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // // POST /api/tshirts
// // export const createTShirt = async (req, res) => {
// //   try {
// //     const body = req.body || {};
// //     // multer files
// //     const frontFile = req?.files?.frontTexture?.[0];
// //     const backFile = req?.files?.backTexture?.[0];

// //     const doc = new TShirt({
// //       name: body.name || "Untitled",
// //       color: body.color || "#ffffff",
// //       sizeLabel: body.sizeLabel || "M",
// //       scale: Number(body.scale || 1),

// //       frontTexturePath: frontFile ? unixifyUpload(frontFile.path) : undefined,
// //       backTexturePath: backFile ? unixifyUpload(backFile.path) : undefined,

// //       frontText: body.frontText || "",
// //       backText: body.backText || "",
// //       frontTextStyle: parseMaybeJSON(body.frontTextStyle),
// //       backTextStyle: parseMaybeJSON(body.backTextStyle),
// //     });

// //     await doc.save();
// //     res.status(201).json({ success: true, item: doc });
// //   } catch (err) {
// //     console.error("createTShirt error:", err);
// //     res.status(500).json({ success: false, message: "Failed to save design" });
// //   }
// // };
// export const createTShirt = async (req, res) => {
//   try {
//     console.log("✅ [createTShirt] body:", req.body);
//     console.log("✅ [createTShirt] files:", req.files);

//     const { name, color, sizeLabel, scale, frontText, backText } = req.body;

//     const frontFile = req?.files?.frontTexture?.[0];
//     const backFile = req?.files?.backTexture?.[0];

//     const doc = new TShirt({
//       name: name || "Untitled",
//       color: color || "#ffffff",
//       sizeLabel: sizeLabel || "M",
//       scale: Number(scale) || 1,
//       frontText,
//       backText,
//       frontTexturePath: frontFile ? frontFile.path : undefined,
//       backTexturePath: backFile ? backFile.path : undefined,
//     });

//     await doc.save();
//     return res.status(201).json({ success: true, item: doc });
//   } catch (err) {
//     console.error("❌ [createTShirt] error:", err);
//     return res.status(500).json({ success: false, message: "Failed to save design" });
//   }
// };
// // PUT /api/tshirts/:id
// export const updateTShirt = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const body = req.body || {};
//     const frontFile = req?.files?.frontTexture?.[0];
//     const backFile = req?.files?.backTexture?.[0];

//     const update = {
//       ...(body.name && { name: body.name }),
//       ...(body.color && { color: body.color }),
//       ...(body.sizeLabel && { sizeLabel: body.sizeLabel }),
//       ...(body.scale && { scale: Number(body.scale) }),
//       ...(body.frontText && { frontText: body.frontText }),
//       ...(body.backText && { backText: body.backText }),
//     };

//     if (body.frontTextStyle) update.frontTextStyle = parseMaybeJSON(body.frontTextStyle);
//     if (body.backTextStyle) update.backTextStyle = parseMaybeJSON(body.backTextStyle);

//     if (frontFile) update.frontTexturePath = unixifyUpload(frontFile.path);
//     if (backFile) update.backTexturePath = unixifyUpload(backFile.path);

//     const saved = await TShirt.findByIdAndUpdate(id, update, { new: true });
//     if (!saved) return res.status(404).json({ success: false, message: "Not found" });
//     res.json({ success: true, item: saved });
//   } catch (err) {
//     console.error("updateTShirt error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // DELETE /api/tshirts/:id
// export const deleteTShirt = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const out = await TShirt.findByIdAndDelete(id);
//     if (!out) return res.status(404).json({ success: false, message: "Not found" });
//     res.json({ success: true });
//   } catch (err) {
//     console.error("deleteTShirt error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // Helpers
// function parseMaybeJSON(v) {
//   if (!v) return undefined;
//   try {
//     if (typeof v === "string") return JSON.parse(v);
//     return v;
//   } catch {
//     return undefined;
//   }
// }

// // convert Windows backslashes to URL-friendly
// function unixifyUpload(p) {
//   return p.split(path.sep).join("/");
// }

import TShirt from "../models/TShirt.js";

/** build a URL path like /uploads/filename.png (never absolute FS paths) */
function toUrlPath(filename) {
  const prefix = process.env.UPLOAD_URL_PREFIX || "/uploads";
  // always forward slashes in URLs
  return `${prefix}/${String(filename).replace(/\\/g, "/")}`.replace(/\/+/g, "/");
}

function parseMaybeJSON(v) {
  if (!v) return undefined;
  try {
    return typeof v === "string" ? JSON.parse(v) : v;
  } catch {
    return undefined;
  }
}

// GET /api/tshirts
export const getTShirts = async (_req, res) => {
  try {
    const items = await TShirt.find().sort({ createdAt: -1 }).lean();
    res.json(items); // Return array directly for frontend compatibility
  } catch (err) {
    console.error("getTShirts error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/tshirts
// expects multipart/form-data with fields:
//   frontTexture (file) optional
//   backTexture  (file) optional
//   name, color, sizeLabel, scale, frontText, backText, frontTextStyle, backTextStyle
// POST /api/tshirts
export const createTShirt = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const {
      name,
      color,
      sizeLabel,
      scale,
      frontText,
      backText,
      frontTextStyle,
      backTextStyle,
      // Inventory fields
      stockQuantity,
      price,
      discountPrice,
      category,
      subCategory,
      brand,
      currency,
      sizes,
      colors,
      description,
      reorder
    } = req.body || {};

    const frontFile = req?.files?.frontTexture?.[0];
    const backFile = req?.files?.backTexture?.[0];
    const imageFile = req?.files?.image?.[0]; // General product image

    const doc = new TShirt({
      name: name || "Untitled",
      color: color || "#ffffff",
      sizeLabel: sizeLabel || "M",
      scale: Number(scale) || 1,
      frontText: frontText || "",
      backText: backText || "",
      frontTextStyle: frontTextStyle,
      backTextStyle: backTextStyle,
      frontTexturePath: frontFile ? `/uploads/${frontFile.filename}` : 
                       imageFile ? `/uploads/${imageFile.filename}` : undefined,
      backTexturePath: backFile ? `/uploads/${backFile.filename}` : undefined,
      // Inventory fields with defaults
      stockQuantity: Number(stockQuantity) || 0,
      price: Number(price) || 0,
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      category: category || "",
      subCategory: subCategory || "",
      brand: brand || "",
      currency: currency || "USD",
      sizes: Array.isArray(sizes) ? sizes : (sizes ? [sizes] : []),
      colors: Array.isArray(colors) ? colors : (colors ? [colors] : []),
      description: description || "",
      reorder: Number(reorder) || 5
    });

    await doc.save();
    return res.status(201).json({ success: true, item: doc });
  } catch (err) {
    console.error("createTShirt error:", err);
    return res.status(500).json({ success: false, message: "Failed to save design" });
  }
};

// PUT /api/tshirts/:id (multipart or JSON)
export const updateTShirt = async (req, res) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    
    console.log("UPDATE REQUEST - ID:", id);
    console.log("UPDATE REQUEST - Body:", b);

    const frontFile = req?.files?.frontTexture?.[0];
    const backFile = req?.files?.backTexture?.[0];
    const imageFile = req?.files?.image?.[0]; // General product image

    const update = {};
    if (b.name) update.name = b.name;
    if (b.color) update.color = b.color;
    if (b.sizeLabel) update.sizeLabel = b.sizeLabel;
    if (b.scale != null) update.scale = Number(b.scale);
    if (b.frontText != null) update.frontText = b.frontText;
    if (b.backText != null) update.backText = b.backText;

    // Inventory fields
    if (b.stockQuantity != null) update.stockQuantity = Number(b.stockQuantity);
    if (b.price != null) update.price = Number(b.price);
    if (b.discountPrice != null) update.discountPrice = Number(b.discountPrice);
    if (b.category) update.category = b.category;
    if (b.subCategory) update.subCategory = b.subCategory;
    if (b.brand) update.brand = b.brand;
    if (b.currency) update.currency = b.currency;
    if (b.sizes) update.sizes = Array.isArray(b.sizes) ? b.sizes : [b.sizes];
    if (b.colors) update.colors = Array.isArray(b.colors) ? b.colors : [b.colors];
    if (b.description) update.description = b.description;
    if (b.reorder != null) update.reorder = Number(b.reorder);

    if (b.frontTextStyle) update.frontTextStyle = parseMaybeJSON(b.frontTextStyle);
    if (b.backTextStyle) update.backTextStyle = parseMaybeJSON(b.backTextStyle);

    // Status update - handle both string and form data
    if (b.status) {
      const statusValue = String(b.status).toLowerCase();
      if (['pending', 'accepted', 'declined'].includes(statusValue)) {
        update.status = statusValue;
      }
    }

    if (frontFile) update.frontTexturePath = toUrlPath(frontFile.filename);
    if (backFile) update.backTexturePath = toUrlPath(backFile.filename);
    // If no frontTexture but we have a general image, use it as frontTexture
    if (!frontFile && imageFile) update.frontTexturePath = toUrlPath(imageFile.filename);

    console.log("UPDATE OBJECT:", update);
    const saved = await TShirt.findByIdAndUpdate(id, update, { new: true });
    if (!saved) return res.status(404).json({ success: false, message: "Not found" });
    console.log("UPDATED DOCUMENT:", saved);
    res.json({ success: true, item: saved });
  } catch (err) {
    console.error("updateTShirt error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/tshirts/:id
export const deleteTShirt = async (req, res) => {
  try {
    const { id } = req.params;
    const out = await TShirt.findByIdAndDelete(id);
    if (!out) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true });
  } catch (err) {
    console.error("deleteTShirt error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/tshirts/report - Generate customization report
export const getCustomizationReport = async (req, res) => {
  try {
    console.log("📊 Report request received with query:", req.query);
    const { status } = req.query;
    
    const query = {};
    if (status && ['pending', 'accepted', 'declined'].includes(status)) {
      query.status = status;
    }

    console.log("📊 Query filter:", query);
    const designs = await TShirt.find(query).sort({ createdAt: -1 }).lean();
    console.log(`📊 Found ${designs.length} designs`);
    
    // Generate statistics
    const stats = {
      total: designs.length,
      pending: designs.filter(d => d.status === 'pending' || !d.status).length,
      accepted: designs.filter(d => d.status === 'accepted').length,
      declined: designs.filter(d => d.status === 'declined').length,
      totalRevenue: designs
        .filter(d => d.status === 'accepted')
        .reduce((sum, d) => sum + (d.price || 0), 0)
    };

    console.log("📊 Report stats:", stats);
    res.json({ success: true, designs, stats });
  } catch (err) {
    console.error("❌ getCustomizationReport error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};