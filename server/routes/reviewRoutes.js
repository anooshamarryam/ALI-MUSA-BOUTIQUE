
const express = require("express");
const router = express.Router();

const Review = require("../models/Review");

// 1. Add a new review
router.post("/", async (req, res) => {
  try {
    const { name, rating, comment } = req.body;

    const newReview = new Review({
      name,
      rating,
      comment
    });

    await newReview.save();

    res.status(201).json({
      message: "Review added successfully!",
      review: newReview
    });

  } catch (error) {
    res.status(500).json({
      message: "Error adding review",
      error: error.message
    });
  }
});

// 2. Get all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().sort({
      createdAt: -1
    });

    res.status(200).json(reviews);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching reviews",
      error: error.message
    });
  }
});

// 3. Delete a review
router.delete("/:id", async (req, res) => {
  try {
    const deletedReview = await Review.findByIdAndDelete(
      req.params.id
    );

    if (!deletedReview) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    res.status(200).json({
      message: "Review deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting review",
      error: error.message
    });
  }
});

module.exports = router;
