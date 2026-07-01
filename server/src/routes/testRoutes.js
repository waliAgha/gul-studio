const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/customer", authMiddleware, (req, res) => {
  res.json({
    message: "Customer Route Accessed",
    user: req.user,
  });
});

router.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    message: "Admin Route Accessed",
  });
});

module.exports = router;
