const mongoose = require("mongoose");
const Bcrypt = require("bcryptjs");
const Signup = require("../models/userModel");

// MongoDB connection
const mongoURI = "mongodb://localhost:27017/fitfuel";
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const createAdmin = async () => {
  try {
    const existingAdmin = await Signup.findOne({ user_type: "Admin" });
    if (existingAdmin) {
      console.log("Admin user already exists.");
      mongoose.connection.close();
      return;
    }

    const hashpassword = await Bcrypt.hash("12345678", 10); // Set a secure password

    const adminUser = new Signup({
      fullname: "Admin User",
      username: "admin",
      email: "admin@example.com",
      age: 30,
      gender: "Other",
      password: hashpassword,
      user_type: "Admin",
      bio: "I am the admin user.",
    });

    await adminUser.save();
    console.log("Admin user created successfully.");
  } catch (err) {
    console.error("Error creating admin user:", err);
  } finally {
    mongoose.connection.close();
  }
};

createAdmin();
