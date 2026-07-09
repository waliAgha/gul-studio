// server/src/utils/deleteImage.js
const fs = require("fs");
const path = require("path");

function deleteImageFile(filenameOrUrl, folder = "products") {
  if (!filenameOrUrl) return;

  let filename = filenameOrUrl;

  if (filenameOrUrl.includes("/uploads/")) {
    // It's one of our own URLs (e.g. http://localhost:5000/uploads/products/xyz.webp)
    // — pull out just the actual filename at the end
    filename = filenameOrUrl.split("/uploads/")[1].split("/").pop();
  } else if (filenameOrUrl.startsWith("http")) {
    // A genuinely external URL (e.g. an old Unsplash link) — nothing local to delete
    return;
  }

  const filePath = path.join(__dirname, "../../uploads", folder, filename);

  fs.unlink(filePath, (err) => {
    if (err && err.code !== "ENOENT") {
      // ENOENT = file already missing, that's fine, ignore it
      console.error("Failed to delete image file:", filePath, err.message);
    }
  });
}

module.exports = { deleteImageFile };
