const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    // Link inquiry with registered customer
    // Guest inquiries will have user = null
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    // Reply written by admin
    adminReply: {
      type: String,
      default: "",
      trim: true,
    },

    // Date when admin replied
    repliedAt: {
      type: Date,
      default: null,
    },

    // Inquiry status
    status: {
      type: String,
      enum: ["Pending", "Replied"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

const Inquiry = mongoose.model("Inquiry", inquirySchema);

module.exports = Inquiry;
