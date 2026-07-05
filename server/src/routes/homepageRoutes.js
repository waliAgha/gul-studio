const express = require("express");

const router = express.Router();

const {
  getSection,
  updateSection,
} = require("../controllers/homepageController");

// Public
router.get("/:section", getSection);

// Admin
router.put("/:section", updateSection);

module.exports = router;
