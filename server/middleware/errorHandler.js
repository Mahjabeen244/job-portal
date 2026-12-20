// runs when no route matches
function notFound(req, res, next) {
  res.status(404).json({ message: "Route not found: " + req.url });
}

// error middleware: it has 4 parameters, that is how Express knows it handles errors
function errorHandler(err, req, res, next) {
  // duplicate email error from MongoDB
  if (err.code === 11000) {
    return res.status(400).json({ message: "Email already registered" });
  }
  res.status(500).json({ message: "Something went wrong", error: err.message });
}

module.exports = { notFound, errorHandler };
