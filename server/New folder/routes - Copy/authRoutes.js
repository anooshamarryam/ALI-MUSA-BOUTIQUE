const express = require("express");

const router = express.Router();

// Import authentication functions
const { registerUser, loginUser } = require("../controllers/authController");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Export router
module.exports = router;
