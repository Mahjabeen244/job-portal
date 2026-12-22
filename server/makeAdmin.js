require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userModel = require("./models/userModel");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => userModel.findOne({ email: "admin@test.com" }))
  .then((admin) => {
    if (admin) {
      console.log("Admin already exists");
      return;
    }
    return bcrypt.hash("admin123", 10).then((hash) =>
      userModel.create({
        name: "Admin",
        email: "admin@test.com",
        password: hash,
        role: "admin",
      })
    ).then(() => console.log("Admin created: admin@test.com / admin123"));
  })
  .then(() => process.exit(0))
  .catch((error) => {
    console.log("Error:", error.message);
    process.exit(1);
  });
