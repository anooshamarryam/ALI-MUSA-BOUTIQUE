
const express = require("express");
const router = express.Router();

const Inquiry = require("../models/Inquiry");

// Add a new inquiry
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newInquiry = new Inquiry({
      name,
      email,
      subject,
      message
    });

    await newInquiry.save();

    res.status(201).json({
      message: "Inquiry submitted successfully!",
      inquiry: newInquiry
    });

  } catch (error) {
    res.status(500).json({
      message: "Error submitting inquiry",
      error: error.message
    });
  }
});

// Get all inquiries
router.get("/", async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    res.status(200).json(inquiries);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching inquiries",
      error: error.message
    });
  }
});

module.exports = router;
