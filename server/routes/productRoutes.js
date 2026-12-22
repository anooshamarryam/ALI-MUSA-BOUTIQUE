const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getFeaturedProducts,
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Public routes
router.get("/featured", getFeaturedProducts);
router.get("/search", searchProducts);
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin routes: single main image + multiple additional images
const productImages = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "images", maxCount: 5 },
]);

router.post("/", protect, adminOnly, productImages, createProduct);
router.put("/:id", protect, adminOnly, productImages, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
