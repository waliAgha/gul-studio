// server/src/scripts/cleanupOrphanedImages.js
require("dotenv").config();
require("reflect-metadata");

const fs = require("fs");
const path = require("path");
const AppDataSource = require("../config/database");

const isDryRun = !process.argv.includes("--force");

// Extracts a bare filename from either a full URL or an already-bare filename
function extractFilename(value) {
  if (!value) return null;
  if (value.includes("/uploads/")) {
    return value.split("/uploads/")[1].split("/").pop();
  }
  if (value.startsWith("http")) {
    return null; // genuinely external URL (e.g. old Unsplash link), not a local file
  }
  return value; // already a bare filename
}

async function cleanup() {
  await AppDataSource.initialize();
  console.log("Database Connected\n");

  const productRepo = AppDataSource.getRepository("Product");
  const categoryRepo = AppDataSource.getRepository("Category");

  // ---- PRODUCTS ----
  const products = await productRepo.find();

  const referencedProductFiles = new Set();

  products.forEach((product) => {
    const files = product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

    files.forEach((f) => {
      const filename = extractFilename(f);
      if (filename) referencedProductFiles.add(filename);
    });
  });

  const productsFolder = path.join(__dirname, "../../uploads/products");
  const actualProductFiles = fs.existsSync(productsFolder)
    ? fs.readdirSync(productsFolder)
    : [];

  const orphanedProductFiles = actualProductFiles.filter(
    (file) => !referencedProductFiles.has(file),
  );

  console.log(`PRODUCTS — ${actualProductFiles.length} files on disk, ${referencedProductFiles.size} referenced in DB`);
  console.log(`Orphaned product files: ${orphanedProductFiles.length}`);
  orphanedProductFiles.forEach((f) => console.log("  -", f));

  // ---- CATEGORIES ----
  const categories = await categoryRepo.find();

  const referencedCategoryFiles = new Set();

  categories.forEach((category) => {
    const filename = extractFilename(category.image);
    if (filename) referencedCategoryFiles.add(filename);
  });

  const categoriesFolder = path.join(__dirname, "../../uploads/categories");
  const actualCategoryFiles = fs.existsSync(categoriesFolder)
    ? fs.readdirSync(categoriesFolder)
    : [];

  const orphanedCategoryFiles = actualCategoryFiles.filter(
    (file) => !referencedCategoryFiles.has(file),
  );

  console.log(`\nCATEGORIES — ${actualCategoryFiles.length} files on disk, ${referencedCategoryFiles.size} referenced in DB`);
  console.log(`Orphaned category files: ${orphanedCategoryFiles.length}`);
  orphanedCategoryFiles.forEach((f) => console.log("  -", f));

  // ---- ACTUALLY DELETE (only if --force was passed) ----
  if (isDryRun) {
    console.log("\n--- DRY RUN ONLY --- Nothing was deleted.");
    console.log("Review the list above, then rerun with --force to actually delete these files:");
    console.log("  node src/scripts/cleanupOrphanedImages.js --force");
  } else {
    console.log("\n--- DELETING ORPHANED FILES ---");

    orphanedProductFiles.forEach((file) => {
      fs.unlinkSync(path.join(productsFolder, file));
      console.log("Deleted:", file);
    });

    orphanedCategoryFiles.forEach((file) => {
      fs.unlinkSync(path.join(categoriesFolder, file));
      console.log("Deleted:", file);
    });

    console.log("\nDone.");
  }

  process.exit(0);
}

cleanup().catch((err) => {
  console.error(err);
  process.exit(1);
});