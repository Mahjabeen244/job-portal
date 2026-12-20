require("dotenv").config();
const bcrypt = require("bcryptjs");
const userModel = require("./models/userModel");
const express = require("express");
const cors = require("cors");
const app = express();
const port = 5001;

const connect = require("./connect");
connect();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("API running");
});

app.post("/api/auth/register", (req, res) => {
  const { name, email, password, role } = req.body;

  bcrypt
    .hash(password, 10)
    .then((hashedPassword) => {
      return userModel.create({
        name: name,
        email: email,
        password: hashedPassword,
        role: role,
      });
    })
    .then((data) => {
      res.json({
        message: "User registered successfully",
        data: {
          id: data._id,
          name: data.name,
          email: data.email,
          role: data.role,
        },
      });
    })
    .catch((error) => {
      res.json({
        message: "Error registering user",
        error: error.message,
      });
    });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  userModel
    .findOne({ email: email })
    .select("+password")
    .then((user) => {
      if (!user) {
        return res.json({ message: "Invalid email or password" });
      }

      return bcrypt.compare(password, user.password).then((isMatch) => {
        if (!isMatch) {
          return res.json({ message: "Invalid email or password" });
        }
        res.json({
          message: "Login successful",
          data: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        });
      });
    })
    .catch((error) => {
      res.json({
        message: "Error logging in",
        error: error.message,
      });
    });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
