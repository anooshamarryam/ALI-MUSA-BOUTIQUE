const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("./models/User");

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminExists = await User.findOne({
      email: "admin@alimusa.com",
    });

    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    await User.create({
      name: "ALI MUSA Admin",
      email: "admin@alimusa.com",
      password: "Admin12345",
      role: "admin",
      isActive: true,
    });

    console.log("Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.log("Seed Error:", error.message);
    process.exit(1);
  }
};

createAdmin();
