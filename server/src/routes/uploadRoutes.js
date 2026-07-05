const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

router.post("/", upload.single("image"), (req, res) => {
  const folder = req.query.folder || "products";

  res.json({
    filename: req.file.filename,
    folder,
    image: `/uploads/${folder}/${req.file.filename}`, // <-- add this
    imageUrl: `http://localhost:5000/uploads/${folder}/${req.file.filename}`,
  });
});

module.exports = router;
