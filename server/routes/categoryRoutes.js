const express = require("express");
const router = express.Router();

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const { protect, adminOnly } = require("../middleware/auth");
const categoryUpload = require("../middleware/categoryUpload");

// Public routes
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// Admin routes with image upload
router.post(
  "/",
  protect,
  adminOnly,
  categoryUpload.single("image"),
  createCategory,
);

router.put(
  "/:id",
  protect,
  adminOnly,
  categoryUpload.single("image"),
  updateCategory,
);

router.delete("/:id", protect, adminOnly, deleteCategory);

module.exports = router;
