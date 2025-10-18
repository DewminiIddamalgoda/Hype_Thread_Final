// // const mongoose = require('mongoose');

// // const TextStyleSchema = new mongoose.Schema({
// //   font: { type: String, default: 'Arial' },
// //   color: { type: String, default: '#000000' },
// //   size: { type: Number, default: 48 },
// //   x: { type: Number, default: 0.5 }, // normalized (0..1)
// //   y: { type: Number, default: 0.5 }  // normalized (0..1)
// // }, { _id: false });

// // const TShirtSchema = new mongoose.Schema({
// //   name: { type: String, required: true },
// //   color: { type: String, default: '#ffffff' },   // base shirt color
// //   sizeLabel: { type: String, default: 'M' },      // S, M, L...
// //   scale: { type: Number, default: 1 },            // scale for 3D viewer
// //   // stored texture file paths (publicly served via /uploads)
// //   frontTexturePath: { type: String },
// //   backTexturePath: { type: String },
// //   // simple metadata for text overlays (optional)
// //   frontText: { type: String },
// //   frontTextStyle: { type: TextStyleSchema },
// //   backText: { type: String },
// //   backTextStyle: { type: TextStyleSchema },
// //   createdAt: { type: Date, default: Date.now },
// //   updatedAt: { type: Date, default: Date.now }
// // });

// // TShirtSchema.pre('save', function(next) {
// //   this.updatedAt = Date.now();
// //   next();
// // });

// // module.exports = mongoose.model('TShirt', TShirtSchema);

// import mongoose from "mongoose";

// const TextStyleSchema = new mongoose.Schema(
//   {
//     font: { type: String, default: "Arial" },
//     color: { type: String, default: "#000000" },
//     size: { type: Number, default: 48 },
//     x: { type: Number, default: 0.5 }, // normalized 0..1 if you use canvas coords
//     y: { type: Number, default: 0.5 },
//   },
//   { _id: false }
// );

// const TShirtSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     color: { type: String, default: "#ffffff" },
//     sizeLabel: { type: String, default: "M" },
//     scale: { type: Number, default: 1 },

//     // file paths saved by multer
//     frontTexturePath: { type: String },
//     backTexturePath: { type: String },

//     // optional text overlays
//     frontText: String,
//     backText: String,
//     frontTextStyle: TextStyleSchema,
//     backTextStyle: TextStyleSchema,
//   },
//   { timestamps: true }
// );

// const TShirt = mongoose.model("TShirt", TShirtSchema);
// export default TShirt;
// import mongoose from "mongoose";

// const TextStyleSchema = new mongoose.Schema(
//   {
//     font: { type: String, default: "Arial" },
//     color: { type: String, default: "#000000" },
//     size: { type: Number, default: 48 },
//     x: { type: Number, default: 0.5 }, // 0..1 normalized canvas coords
//     y: { type: Number, default: 0.5 }
//   },
//   { _id: false }
// );

// const TShirtSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     color: { type: String, default: "#ffffff" },
//     sizeLabel: { type: String, default: "M" },
//     scale: { type: Number, default: 1 },

//     // file paths (URL paths served by Express static)
//     frontTexturePath: { type: String },
//     backTexturePath: { type: String },

//     // optional text overlays
//     frontText: String,
//     backText: String,
//     frontTextStyle: TextStyleSchema,
//     backTextStyle: TextStyleSchema
//   },
//   { timestamps: true }
// );

// export default mongoose.model("TShirt", TShirtSchema);


import mongoose from "mongoose";

const TextStyleSchema = new mongoose.Schema(
  {
    font: { type: String, default: "Arial" },
    color: { type: String, default: "#000000" },
    size: { type: Number, default: 48 },
    x: { type: Number, default: 0.5 }, // 0..1 normalized canvas coords
    y: { type: Number, default: 0.5 }
  },
  { _id: false }
);

const TShirtSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    color: { type: String, default: "#ffffff" },
    sizeLabel: { type: String, default: "M" },
    scale: { type: Number, default: 1 },

    status: { type: String, enum: ['pending','accepted','declined'], default: 'pending' },

    // Inventory fields
    stockQuantity: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
    discountPrice: { type: Number },
    category: { type: String },
    subCategory: { type: String },
    brand: { type: String },
    currency: { type: String, default: "USD" },
    sizes: [{ type: String }],
    colors: [{ type: String }],
    description: { type: String },
    reorder: { type: Number, default: 5 }, // Reorder level

    // file paths (URL paths served by Express static)
    frontTexturePath: { type: String },
    backTexturePath: { type: String },

    // optional text overlays
    frontText: String,
    backText: String,
    frontTextStyle: TextStyleSchema,
    backTextStyle: TextStyleSchema
  },
  { timestamps: true }
);

export default mongoose.model("TShirt", TShirtSchema);