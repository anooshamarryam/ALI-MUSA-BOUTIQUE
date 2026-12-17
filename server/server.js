const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Load environment variables
dotenv.config();

// Import database connection
const connectDB = require("./config/db");

// Import routes and middleware
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/error");

// Create Express application
const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Home route
app.get("/", (req, res) => {
  res.send("ALI MUSA BOUTIQUE API is running!");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Error handling
app.use(errorHandler);

// Server port
const PORT = process.env.PORT || 5000;

// Start server after MongoDB connects
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
