const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  getUserById,
  updateUserStatus,
} = require("../controllers/userController");

const { protect, adminOnly } = require("../middleware/auth");

// Normal user routes
router.get("/profile", protect, getMyProfile);
router.put("/profile", protect, updateMyProfile);

// Admin-only routes
router.get("/", protect, adminOnly, getAllUsers);
router.get("/:id", protect, adminOnly, getUserById);
router.patch("/:id/status", protect, adminOnly, updateUserStatus);

module.exports = router;
