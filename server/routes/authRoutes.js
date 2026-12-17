const express = require("express");

const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");

const { protect } = require("../middleware/auth");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected Profile Test API
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    message: "You are authorized!",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = router;
