// controllers/supplierController.js
import mongoose from "mongoose";
import jwt from "jsonwebtoken"; // ✅ add
import Supplier from "../supplierModel/supplierModel.js";
import SupplierOrder from "../supplierModel/orderModel.js";

/* Helper: strip out Mongo props */
function strip(doc) {
  if (!doc) return doc;
  const { __v, ...safe } = doc;
  return safe;
}

/* NEW helpers for login */
function normEmail(e) {
  return String(e || "").trim().toLowerCase();
}
function normPhone(p) {
  // keep only digits for comparison: "077-123 4567" -> "0771234567"
  return String(p || "").replace(/\D/g, "");
}

/* ===================== CRUD ===================== */
async function getAllSuppliers(req, res) {
  try {
    const suppliers = await Supplier.find().lean();
    return res.status(200).json({ success: true, suppliers: suppliers.map(strip) });
  } catch (err) {
    console.error("getAllSuppliers error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// async function addSupplier(req, res) {
//   try {
//     const { name, email, phone, company, address, categories } = req.body || {};
//     if (!name) return res.status(400).json({ success: false, message: "Supplier name is required" });

//     const supplier = await Supplier.create({
//       name,
//       email,
//       phone,
//       company,
//       address,
//       categories,
//     });

//     return res.status(201).json({ success: true, supplier: strip(supplier.toObject()) });
//   } catch (err) {
//     console.error("addSupplier error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }
async function addSupplier(req, res) {
  try {
    const { name, email, phone, company, address, categories } = req.body || {};

    // Manual validations (extra safety beyond Mongoose)
    if (!name?.trim()) {
      return res.status(400).json({ success: false, message: "Supplier name is required" });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    if (phone && !/^\+?\d{7,15}$/.test(phone)) {
      return res.status(400).json({ success: false, message: "Phone number must be 7–15 digits" });
    }

    if (company && company.length < 2) {
      return res.status(400).json({ success: false, message: "Company name is too short" });
    }

    if (address && address.length < 5) {
      return res.status(400).json({ success: false, message: "Address must be more descriptive" });
    }

    // Prevent duplicates
    if (email || phone) {
      const existing = await Supplier.findOne({
        $or: [{ email: email?.trim() }, { phone: phone?.trim() }],
      });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "Supplier already exists with this email or phone.",
        });
      }
    }

    const supplier = await Supplier.create({
      name: name.trim(),
      email: email?.trim() || "",
      phone: phone?.trim() || "",
      company: company?.trim() || "",
      address: address?.trim() || "",
      categories: Array.isArray(categories) ? categories : [],
    });

    return res.status(201).json({
      success: true,
      message: "Supplier added successfully",
      supplier: strip(supplier.toObject()),
    });
  } catch (err) {
    console.error("addSupplier error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getSupplierById(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ success: false, message: "Invalid supplier ID" });

  try {
    const supplier = await Supplier.findById(id).lean();
    if (!supplier) return res.status(404).json({ success: false, message: "Supplier not found" });
    return res.status(200).json({ success: true, supplier: strip(supplier) });
  } catch (err) {
    console.error("getSupplierById error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function updateSupplier(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ success: false, message: "Invalid supplier ID" });

  try {
    const updated = await Supplier.findByIdAndUpdate(id, { $set: req.body }, { new: true }).lean();
    if (!updated) return res.status(404).json({ success: false, message: "Supplier not found" });
    return res.status(200).json({ success: true, supplier: strip(updated) });
  } catch (err) {
    console.error("updateSupplier error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function deleteSupplier(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ success: false, message: "Invalid supplier ID" });

  try {
    const deleted = await Supplier.findByIdAndDelete(id).lean();
    if (!deleted) return res.status(404).json({ success: false, message: "Supplier not found" });
    return res.status(200).json({ success: true, message: "Supplier deleted", supplier: strip(deleted) });
  } catch (err) {
    console.error("deleteSupplier error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ===================== Orders ===================== */
async function placeOrder(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid supplier ID" });

    const { products } = req.body;
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ success: false, message: "Order must include at least one product" });
    }

    const totalAmount = products.reduce((sum, p) => sum + p.quantity * p.unitPrice, 0);

    const order = await SupplierOrder.create({ supplier: id, products, totalAmount });

    await Supplier.findByIdAndUpdate(id, {
      $inc: { totalOrders: 1 },
      $set: { lastOrderDate: new Date() },
    });

    return res.status(201).json({ success: true, order });
  } catch (err) {
    console.error("placeOrder error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getOrdersBySupplier(req, res) {
  try {
    const { id } = req.params;
    const orders = await SupplierOrder.find({ supplier: id }).populate("supplier", "name company").lean();
    return res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("getOrdersBySupplier error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function updateOrderStatus(req, res) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    if (!["pending", "processing", "shipped", "delivered", "cancelled"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const order = await SupplierOrder.findByIdAndUpdate(orderId, { $set: { status } }, { new: true }).lean();
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    return res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("updateOrderStatus error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ===================== Supplier History ===================== */
async function getSupplierHistory(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid supplier ID" });

    const supplier = await Supplier.findById(id).lean();
    if (!supplier) return res.status(404).json({ success: false, message: "Supplier not found" });

    const orders = await SupplierOrder.find({ supplier: id }).sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      history: {
        supplier: strip(supplier),
        orders,
      },
    });
  } catch (err) {
    console.error("getSupplierHistory error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ===================== Analytics ===================== */
async function supplierPerformance(req, res) {
  try {
    const topSuppliers = await Supplier.find().sort({ totalOrders: -1 }).limit(5).lean();
    return res.status(200).json({ success: true, topSuppliers });
  } catch (err) {
    console.error("supplierPerformance error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ===================== AUTH (email + mobile) ===================== */
async function loginSupplier(req, res) {
  try {
    const emailIn = normEmail(req.body?.email);
    const phoneIn = normPhone(req.body?.phone);

    if (!emailIn || !phoneIn) {
      return res.status(400).json({ success: false, message: "Email and mobile are required" });
    }

    const supplier = await Supplier.findOne({ email: emailIn }).lean();
    if (!supplier) {
      return res.status(401).json({ success: false, message: "Invalid email or mobile" });
    }

    const phoneDb = normPhone(supplier.phone || "");
    if (phoneDb !== phoneIn) {
      return res.status(401).json({ success: false, message: "Invalid email or mobile" });
    }

    const token = jwt.sign(
      { id: supplier._id.toString(), role: "supplier" },
      process.env.JWT_SECRET || "dev_secret_change_me",
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      supplier: strip(supplier),
    });
  } catch (err) {
    console.error("loginSupplier error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function myProfile(req, res) {
  try {
    const supplierId = req.user?.id;
    if (!supplierId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const supplier = await Supplier.findById(supplierId).lean();
    if (!supplier) return res.status(404).json({ success: false, message: "Supplier not found" });

    return res.json({ success: true, supplier: strip(supplier) });
  } catch (err) {
    console.error("myProfile error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export {
  getAllSuppliers,
  addSupplier,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
  placeOrder,
  getOrdersBySupplier,
  updateOrderStatus,
  getSupplierHistory,
  supplierPerformance,
  loginSupplier,
  myProfile,
};
