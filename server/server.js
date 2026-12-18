const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded images
app.use("/uploads", express.static("uploads"));

// Import Existing Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");

// Import Khadija's Routes
const reviewRoutes = require("./routes/reviewRoutes");
const inquiryRoutes = require("./routes/inquiryRoutes");

// Import Aqsa's Routes
const categoryRoutes = require("./routes/categoryRoutes");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

// Reviews and Inquiries Routes
app.use("/api/reviews", reviewRoutes);
app.use("/api/inquiries", inquiryRoutes);

// Categories Route
app.use("/api/categories", categoryRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("ALI MUSA BOUTIQUE API is running!");
});

// Not Found Middleware
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server startup error:", error.message);
    process.exit(1);
  }
};

startServer();
