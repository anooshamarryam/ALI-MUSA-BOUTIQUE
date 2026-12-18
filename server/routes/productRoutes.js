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
} = require("../controllers/productController");

// Admin only: Add Product
router.post("/", protect, adminOnly, upload.single("image"), createProduct);

// Public: Get All Products
router.get("/", getProducts);

// Public: Get Single Product
router.get("/:id", getProductById);

// Admin only: Update Product
router.put("/:id", protect, adminOnly, upload.single("image"), updateProduct);

// Admin only: Delete Product
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
