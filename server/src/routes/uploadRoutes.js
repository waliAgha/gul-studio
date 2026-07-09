const express = require("express");
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const router = express.Router();

const upload = require("../config/multer");

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const folder = req.query.folder || "products";

    const uploadPath = path.join(__dirname, "../../uploads", folder);

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    const filename = `${folder}-${Date.now()}.webp`;
    const filePath = path.join(uploadPath, filename);

    await sharp(req.file.buffer)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(filePath);

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    res.json({
      filename,
      folder,
      image: `/uploads/${folder}/${filename}`,
      imageUrl: `${baseUrl}/uploads/${folder}/${filename}`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Upload processing failed" });
  }
});

module.exports = router;
