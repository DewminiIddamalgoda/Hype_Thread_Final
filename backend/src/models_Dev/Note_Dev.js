import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId, // or UUID if you generate manually
      default: () => new mongoose.Types.ObjectId(),
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Men", "Women", "Kids", "Accessories"], // optional: restrict values
    },
    subCategory: {
      type: String,
      required: true,
    },
    sizes: {
      type: [String], // array of sizes
      default: [],
    },
    colors: [
      {
        type: [String], 
        default: []
      },
    ],
    material: {
      type: String,
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number,
    },
    currency: {
      type: String,
      default: "LKR",
    },
    stockQuantity: {
      type: Number,
      default: 0,
    },
    images: {
      type: [String], // URLs of product images
      default: [],
    },
    videoUrl: {
      type: String,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true } // adds createdAt, updatedAt
);

const Product = mongoose.model("Product", productSchema);

export default Product;
