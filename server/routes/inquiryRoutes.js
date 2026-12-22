const express = require("express");
const router = express.Router();

const mongoose = require("mongoose");
const Inquiry = require("../models/Inquiry");

const { protect, adminOnly } = require("../middleware/auth");

// ======================================
// SUBMIT INQUIRY (LOGGED-IN CUSTOMER)
// ======================================

router.post("/", protect, async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: "Subject and message are required.",
      });
    }

    const inquiry = await Inquiry.create({
      user: req.user._id,
      name: req.user.name,
      email: req.user.email,
      subject: subject.trim(),
      message: message.trim(),
    });

    res.status(201).json({
      message: "Inquiry submitted successfully!",
      inquiry,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit inquiry.",
      error: error.message,
    });
  }
});

// ======================================
// GET ALL INQUIRIES (ADMIN)
// ======================================

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const inquiries = await Inquiry.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(inquiries);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch inquiries.",
    });
  }
});

// ======================================
// GET MY INQUIRIES (CUSTOMER)
// ======================================

router.get("/my-inquiries", protect, async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(inquiries);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your inquiries.",
    });
  }
});

// ======================================
// ADMIN REPLY TO INQUIRY
// ======================================

router.put("/:id/reply", protect, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;
    const { adminReply } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid inquiry ID.",
      });
    }

    if (!adminReply?.trim()) {
      return res.status(400).json({
        message: "Reply cannot be empty.",
      });
    }

    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({
        message: "Inquiry not found.",
      });
    }

    inquiry.adminReply = adminReply.trim();
    inquiry.repliedAt = new Date();
    inquiry.status = "Replied";

    await inquiry.save();

    res.status(200).json({
      message: "Reply sent successfully!",
      inquiry,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send reply.",
    });
  }
});

// ======================================
// DELETE INQUIRY (ADMIN)
// ======================================

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid inquiry ID.",
      });
    }

    const inquiry = await Inquiry.findByIdAndDelete(id);

    if (!inquiry) {
      return res.status(404).json({
        message: "Inquiry not found.",
      });
    }

    res.status(200).json({
      message: "Inquiry deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete inquiry.",
    });
  }
});

module.exports = router;
