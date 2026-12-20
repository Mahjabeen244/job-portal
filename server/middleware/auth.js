const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

// protect: only logged-in users can pass
function protect(req, res, next) {
  const header = req.headers.authorization; // looks like: "Bearer eyJhbG..."

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please login first" });
  }

  const token = header.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    userModel
      .findById(decoded.id)
      .then((user) => {
        if (!user) {
          return res.status(401).json({ message: "User not found" });
        }
        req.user = user; // save the user so next routes can use it
        next();
      })
      .catch((error) => {
        res.status(500).json({ message: error.message });
      });
  });
}

// authorize: only the given roles can pass, e.g. authorize('recruiter')
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied for your role" });
    }
    next();
  };
}

module.exports = { protect, authorize };
