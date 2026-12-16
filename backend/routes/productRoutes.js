
import express from "express";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import protectAdmin from "../middleware/protectAdmin.js";

const router = express.Router();

// Public routes: customers can browse products
router.get("/", getProducts);
router.get("/:id", getProductById);

// Protected routes: admin only
router.post("/", protectAdmin, createProduct);
router.put("/:id", protectAdmin, updateProduct);
router.delete("/:id", protectAdmin, deleteProduct);

export default router;
