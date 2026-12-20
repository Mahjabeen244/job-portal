require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = express();
const port = 5001;

// database connection
const connect = require("./connection");
connect();

// model
const userModel = require("./models/userModel");

// our middlewares
const logger = require("./middleware/logger");
const { validateRegister, validateLogin } = require("./middleware/validate");
const { protect, authorize } = require("./middleware/auth");
const { notFound, errorHandler } = require("./middleware/errorHandler");

// ---------- application level middlewares (run for every request) ----------
app.use(logger);
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API running");
});

// ---------- register (validateRegister runs before the route) ----------
app.post("/api/auth/register", validateRegister, (req, res, next) => {
  const { name, email, password, role } = req.body;

  // nobody can make themselves admin from signup
  const safeRole = role === "recruiter" ? "recruiter" : "candidate";

  bcrypt
    .hash(password, 10)
    .then((hashedPassword) => {
      return userModel.create({
        name: name,
        email: email,
        password: hashedPassword,
        role: safeRole,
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
      next(error); // sends the error to errorHandler
    });
});

// ---------- login ----------
app.post("/api/auth/login", validateLogin, (req, res, next) => {
  const { email, password } = req.body;

  userModel
    .findOne({ email: email })
    .select("+password")
    .then((user) => {
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      return bcrypt.compare(password, user.password).then((isMatch) => {
        if (!isMatch) {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        // make a token, the user sends it back with every later request
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
          expiresIn: "7d",
        });

        res.json({
          message: "Login successful",
          token: token,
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
      next(error);
    });
});

// ---------- protected route: any logged-in user ----------
app.get("/api/auth/me", protect, (req, res) => {
  res.json({ message: "You are logged in", data: req.user });
});

// ---------- role route: only recruiter ----------
app.get("/api/recruiter-test", protect, authorize("recruiter"), (req, res) => {
  res.json({ message: "Welcome recruiter " + req.user.name });
});

// ---------- these two MUST stay at the bottom ----------
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
