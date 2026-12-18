const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { protect, adminOnly } = require("../middleware/auth");

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getFeaturedProducts,
} = require("../controllers/productController");

// Public routes
router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/featured", getFeaturedProducts);
router.get("/:id", getProductById);

// Admin routes
// Add product with image upload
router.post("/", protect, adminOnly, upload.single("image"), createProduct);

// Update product with image upload
router.put("/:id", protect, adminOnly, upload.single("image"), updateProduct);

// Delete product
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
