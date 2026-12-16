
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    team: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "Club Jerseys",
        "National Jerseys",
        "Half Sleeve",
        "Full Sleeve",
        "Kids",
        "Oversized",
      ],
      required: true,
    },

    season: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    oldPrice: {
      type: Number,
      default: 0,
    },

    image: {
      type: String,
      required: true,
    },

    images: {
      type: [String],
      default: [],
    },

    badge: {
      type: String,
      default: "NEW",
    },

    sizes: {
      type: [String],
      default: ["S", "M", "L", "XL", "XXL"],
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    description: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
