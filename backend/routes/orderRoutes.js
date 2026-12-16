import express from "express";

import {
  createOrder,
  getMyOrders,
} from "../controllers/orderController.js";

import protectUser from "../middleware/protectUser.js";

const router = express.Router();

router.post("/", protectUser, createOrder);
router.get("/my-orders", protectUser, getMyOrders);

export default router;