// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const { Schema } = mongoose;

// const adminSchema = new Schema(
//   {
//     name:  { type: String, required: true },
//     email: { type: String, required: true, lowercase: true, unique: true, index: true },
//     phone: { type: String, required: true },
//     password: { type: String, required: true, select: false }, // hide by default
//   },
//   { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
// );

// // Strip password if it ends up in JSON somehow
// adminSchema.methods.toJSON = function () {
//   const obj = this.toObject();
//   delete obj.password;
//   return obj;
// };

// // Hash password on create/save
// adminSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// // Hash password on update (findByIdAndUpdate / findOneAndUpdate)
// adminSchema.pre("findOneAndUpdate", async function (next) {
//   const update = this.getUpdate() || {};
//   const pwd = update.password ?? update.$set?.password;
//   if (pwd) {
//     const hashed = await bcrypt.hash(pwd, 10);
//     if (update.password) update.password = hashed;
//     if (update.$set?.password) update.$set.password = hashed;
//     this.setUpdate(update);
//   }
//   next();
// });

// // Compare entered password with hashed
// adminSchema.methods.comparePassword = function (candidate) {
//   return bcrypt.compare(candidate, this.password);
// };

// module.exports = mongoose.model("Admin", adminSchema);



import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { Schema } = mongoose;

const adminSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: {
      type: String,
      required: true,
      match: /^\d{10}$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Strip password if it ends up in JSON somehow
adminSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

// Hash password on create/save
adminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Hash password on update (findByIdAndUpdate / findOneAndUpdate)
adminSchema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate() || {};
  const pwd = update.password ?? update.$set?.password;
  if (pwd) {
    const hashed = await bcrypt.hash(pwd, 10);
    if (update.password) update.password = hashed;
    if (update.$set?.password) update.$set.password = hashed;
    this.setUpdate(update);
  }
  next();
});

// Compare entered password with hashed
adminSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model("Admin", adminSchema);
