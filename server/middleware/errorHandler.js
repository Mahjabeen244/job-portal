// runs when no route matches
function notFound(req, res, next) {
  res.status(404).json({ message: "Route not found: " + req.url });
}

// error middleware: it has 4 parameters, that is how Express knows it handles errors
function errorHandler(err, req, res, next) {
  // file upload errors (wrong type or too big)
  if (
    err.name === "MulterError" ||
    err.message === "Only PDF files are allowed"
  ) {
    return res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "File is too large (max 2 MB)"
          : err.message,
    });
  }

  // duplicate error from MongoDB
  if (err.code === 11000) {
    if (err.keyPattern && err.keyPattern.email) {
      return res.status(400).json({ message: "Email already registered" });
    }
    return res
      .status(400)
      .json({ message: "You have already applied to this job" });
  }

  // wrong id format
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }

  res.status(500).json({ message: "Something went wrong", error: err.message });
}

module.exports = { notFound, errorHandler };
