const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

router.post("/", upload.single("image"), (req, res) => {
  const folder = req.query.folder || "products";

  const baseUrl = `${req.protocol}://${req.get("host")}`;

  res.json({
    filename: req.file.filename,
    folder,
    image: `/uploads/${folder}/${req.file.filename}`,
    imageUrl: `${baseUrl}/uploads/${folder}/${req.file.filename}`,
  });
});

module.exports = router;