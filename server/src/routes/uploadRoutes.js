const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

router.post("/", upload.single("image"), (req, res) => {
  const folder = req.query.folder || "products";

  res.json({
    filename: req.file.filename,
    folder,
    imageUrl: `http://localhost:5000/uploads/${folder}/${req.file.filename}`,
  });
});

module.exports = router;
