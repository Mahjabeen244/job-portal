// checks register data
function validateRegister(req, res, next) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }
  next();
}

// checks login data
function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  next();
}

// checks job data
function validateJob(req, res, next) {
  const { title, company, description, location } = req.body;

  if (!title || !company || !description || !location) {
    return res.status(400).json({
      message: "Title, company, description and location are required",
    });
  }
  next();
}

// checks the new status sent by the recruiter
function validateStatus(req, res, next) {
  const { status } = req.body;
  const allowed = ["pending", "shortlisted", "rejected"];

  if (!status || !allowed.includes(status)) {
    return res
      .status(400)
      .json({ message: "Status must be pending, shortlisted or rejected" });
  }
  next();
}

module.exports = {
  validateRegister,
  validateLogin,
  validateJob,
  validateStatus,
};
