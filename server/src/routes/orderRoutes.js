const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Customer
router.post("/", authMiddleware, createOrder);

router.get("/my-orders", authMiddleware, getMyOrders);

// Admin
router.get("/", authMiddleware, adminMiddleware, getOrders);

router.get("/:id", authMiddleware, adminMiddleware, getOrderById);

router.put("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;
