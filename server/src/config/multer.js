const multer = require("multer");

// Memory storage — the file arrives as a buffer instead of being
// written to disk immediately. This lets uploadRoutes.js resize and
// compress the image with sharp (converting to WebP) before saving
// it into the correct uploads/products or uploads/categories folder.
const storage = multer.memoryStorage();

module.exports = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB raw upload limit, before compression
});