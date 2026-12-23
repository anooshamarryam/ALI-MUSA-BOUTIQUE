const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

// Load environment variables
dotenv.config();

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =====================================
// IMPORT ROUTES
// =====================================

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");

const reviewRoutes = require("./routes/reviewRoutes");
const inquiryRoutes = require("./routes/inquiryRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const orderRoutes = require("./routes/orderRoutes");

// =====================================
// CHECK ALL ROUTES
// =====================================

const routes = {
  authRoutes,
  productRoutes,
  userRoutes,
  reviewRoutes,
  inquiryRoutes,
  categoryRoutes,
  cartRoutes,
  wishlistRoutes,
  orderRoutes,
};

console.log("\n========== ROUTE CHECK ==========");

let invalidRoute = false;

Object.entries(routes).forEach(([name, route]) => {
  const valid = typeof route === "function";

  console.log(`${name}: ${typeof route} ${valid ? "✓" : "✗"}`);

  if (!valid) {
    invalidRoute = true;
  }
});

console.log("=================================\n");

if (invalidRoute) {
  throw new Error(
    "Invalid route export found. Check the route file showing ✗ above.",
  );
}

// =====================================
// API ROUTES
// =====================================

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

app.use("/api/reviews", reviewRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/categories", categoryRoutes);

app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("ALI MUSA BOUTIQUE API is running!");
});

// =====================================
// NOT FOUND MIDDLEWARE
// =====================================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// =====================================
// START SERVER
// =====================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log("MongoDB Connected Successfully");
      console.log("All API routes loaded successfully");
    });
  } catch (error) {
    console.log("Server startup error:", error);
    process.exit(1);
  }
};

startServer();
