// // adminController.js
// const mongoose = require("mongoose");
// const jwt = require("jsonwebtoken");
// const Admin = require("../adminModel/adminModel"); // adjust path if needed

// // Helper: remove sensitive fields before sending
// function strip(doc) {
//   if (!doc) return doc;
//   const { password, __v, ...safe } = doc;
//   return safe;
// }

// // Normalize email consistently
// function normEmail(e) {
//   return String(e || "").trim().toLowerCase();
// }

// /* ===================== CRUD ===================== */

// // GET /Admins
// async function getAllAdmins(req, res) {
//   try {
//     const admins = await Admin.find().lean();
//     return res.status(200).json({ success: true, admins: admins.map(strip) });
//   } catch (err) {
//     console.error("getAllAdmins error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// // POST /Admins/add
// // NOTE: Do NOT hash here — let the model hooks hash the password.
// async function addAdmins(req, res) {
//   try {
//     const { name, email, phone, password } = req.body || {};
//     if (!name || !email || !phone || !password) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const em = normEmail(email);
//     const exists = await Admin.findOne({ email: em });
//     if (exists) {
//       return res.status(409).json({ success: false, message: "Email already in use" });
//     }

//     const admin = await Admin.create({ name, email: em, phone, password });
//     return res.status(201).json({
//       success: true,
//       admin: { _id: admin._id, name: admin.name, email: admin.email, phone: admin.phone },
//     });
//   } catch (err) {
//     if (err && err.code === 11000) {
//       return res.status(409).json({ success: false, message: "Email already in use" });
//     }
//     console.error("addAdmins error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// // GET /Admins/:id
// async function getById(req, res) {
//   const { id } = req.params;
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).json({ success: false, message: "Invalid admin ID" });
//   }
//   try {
//     const admin = await Admin.findById(id).lean();
//     if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
//     return res.status(200).json({ success: true, admin: strip(admin) });
//   } catch (err) {
//     console.error("getById error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// // PUT/PATCH /Admins/:id
// // NOTE: Do NOT hash here — rely on model's pre('findOneAndUpdate') to hash if password present.
// async function updateAdmin(req, res) {
//   const { id } = req.params;
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).json({ success: false, message: "Invalid admin ID" });
//   }

//   const allowed = ["name", "email", "phone", "password"];
//   const updates = {};
//   for (const k of allowed) {
//     if (k in req.body) updates[k] = req.body[k];
//   }
//   if (Object.keys(updates).length === 0) {
//     return res.status(400).json({ success: false, message: "No valid fields to update" });
//   }
//   if (updates.email) updates.email = normEmail(updates.email);

//   try {
//     const updated = await Admin.findByIdAndUpdate(
//       id,
//       { $set: updates },
//       { new: true, runValidators: true, context: "query" }
//     ).lean();

//     if (!updated) return res.status(404).json({ success: false, message: "Admin not found" });
//     return res.status(200).json({ success: true, admin: strip(updated) });
//   } catch (err) {
//     if (err && err.code === 11000) {
//       return res.status(409).json({ success: false, message: "Email already in use" });
//     }
//     console.error("updateAdmin error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// // DELETE /Admins/:id
// async function deleteAdmin(req, res) {
//   const { id } = req.params;
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).json({ success: false, message: "Invalid admin ID" });
//   }
//   try {
//     const deleted = await Admin.findByIdAndDelete(id).lean();
//     if (!deleted) return res.status(404).json({ success: false, message: "Admin not found" });
//     return res.status(200).json({ success: true, message: "Admin deleted", admin: strip(deleted) });
//   } catch (err) {
//     console.error("deleteAdmin error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }

// /* ===================== AUTH ===================== */
// // POST /Admins/login
// async function loginAdmin(req, res) {
//   try {
//     const email = String(req.body?.email || "").trim().toLowerCase();
//     const password = req.body?.password || "";
//     if (!email || !password) {
//       return res.status(400).json({ success: false, message: "Email and password required" });
//     }

//     // password is select:false in the model
//     const admin = await Admin.findOne({ email }).select("+password");
//     if (!admin) return res.status(401).json({ success: false, message: "Invalid email or password" });

//     const ok = await admin.comparePassword(password); // uses bcrypt.compare under the hood
//     if (!ok) return res.status(401).json({ success: false, message: "Invalid email or password" });

//     const token = jwt.sign(
//       { id: admin._id.toString(), role: "admin" },
//       process.env.JWT_SECRET || "dev_secret_change_me",
//       { expiresIn: "1d" }
//     );

//     return res.json({
//       success: true,
//       message: "Login successful",
//       token,
//       admin: { id: admin._id, name: admin.name, email: admin.email, phone: admin.phone },
//     });
//   } catch (e) {
//     console.error("loginAdmin error:", e);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// }


// module.exports = {
//   getAllAdmins,
//   addAdmins,
//   getById,
//   updateAdmin,
//   deleteAdmin,
//   loginAdmin,
// };


import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import Admin from "../adminModel/adminModel.js";

// Helper: remove sensitive fields before sending
function strip(doc) {
  if (!doc) return doc;
  const { password, __v, ...safe } = doc;
  return safe;
}

function normEmail(e) {
  return String(e || "").trim().toLowerCase();
}

/* ===================== CRUD ===================== */

async function getAllAdmins(req, res) {
  try {
    const admins = await Admin.find().lean();
    return res.status(200).json({ success: true, admins: admins.map(strip) });
  } catch (err) {
    console.error("getAllAdmins error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function addAdmins(req, res) {
  try {
    const { name, email, phone, password } = req.body || {};
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const em = normEmail(email);
    const exists = await Admin.findOne({ email: em });
    if (exists) {
      return res.status(409).json({ success: false, message: "Email already in use" });
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ success: false, message: "Phone number must be exactly 10 digits" });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters long" });
    }

    const admin = await Admin.create({ name, email: em, phone, password });
    return res.status(201).json({
      success: true,
      admin: { _id: admin._id, name: admin.name, email: admin.email, phone: admin.phone },
    });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({ success: false, message: "Email already in use" });
    }
    console.error("addAdmins error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getById(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid admin ID" });
  }
  try {
    const admin = await Admin.findById(id).lean();
    if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
    return res.status(200).json({ success: true, admin: strip(admin) });
  } catch (err) {
    console.error("getById error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function updateAdmin(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid admin ID" });
  }

  const allowed = ["name", "email", "phone", "password"];
  const updates = {};
  for (const k of allowed) {
    if (k in req.body) updates[k] = req.body[k];
  }
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ success: false, message: "No valid fields to update" });
  }
  if (updates.email) updates.email = normEmail(updates.email);

  try {
    const updated = await Admin.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true, context: "query" }
    ).lean();

    if (!updated) return res.status(404).json({ success: false, message: "Admin not found" });
    return res.status(200).json({ success: true, admin: strip(updated) });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({ success: false, message: "Email already in use" });
    }
    console.error("updateAdmin error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function deleteAdmin(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid admin ID" });
  }
  try {
    const deleted = await Admin.findByIdAndDelete(id).lean();
    if (!deleted) return res.status(404).json({ success: false, message: "Admin not found" });
    return res.status(200).json({ success: true, message: "Admin deleted", admin: strip(deleted) });
  } catch (err) {
    console.error("deleteAdmin error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ===================== AUTH ===================== */
async function loginAdmin(req, res) {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = req.body?.password || "";
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) return res.status(401).json({ success: false, message: "Invalid email or password" });

    const ok = await admin.comparePassword(password);
    if (!ok) return res.status(401).json({ success: false, message: "Invalid email or password" });

    const token = jwt.sign(
      { id: admin._id.toString(), role: "admin" },
      process.env.JWT_SECRET || "dev_secret_change_me",
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, phone: admin.phone },
    });
  } catch (e) {
    console.error("loginAdmin error:", e);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export {
  getAllAdmins,
  addAdmins,
  getById,
  updateAdmin,
  deleteAdmin,
  loginAdmin,
};
