require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const upload = require("./middleware/upload");
const app = express();
const port = process.env.PORT || 5001;

// database connection
const connect = require("./connection");
connect();

// models
const userModel = require("./models/userModel");
const jobModel = require("./models/jobModel");
const applicationModel = require("./models/applicationModel");

// our middlewares
const logger = require("./middleware/logger");
const {
  validateRegister,
  validateLogin,
  validateJob,
  validateStatus,
} = require("./middleware/validate");
const { protect, authorize } = require("./middleware/auth");
const { notFound, errorHandler } = require("./middleware/errorHandler");

// ---------- application level middlewares ----------
const subscriberRoutes = require("./routes/subscriberRoutes");
app.use(logger);
app.use(cors());
app.use(express.json());
app.use("/api/subscribe", subscriberRoutes);

// lets the browser open saved resume files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// test route
app.get("/", (req, res) => {
  res.send("API running");
});

// ================= AUTH ROUTES =================

// register
app.post("/api/auth/register", validateRegister, (req, res, next) => {
  const { name, email, password, role } = req.body;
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
      next(error);
    });
});

// login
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

// who am I (any logged-in user)
app.get("/api/auth/me", protect, (req, res) => {
  res.json({ message: "You are logged in", data: req.user });
});

// role test (only recruiter)
app.get("/api/recruiter-test", protect, authorize("recruiter"), (req, res) => {
  res.json({ message: "Welcome recruiter " + req.user.name });
});

// ================= JOB ROUTES =================

// 1. create job (only recruiter)
app.post(
  "/api/jobs",
  protect,
  authorize("recruiter"),
  validateJob,
  (req, res, next) => {
    const { title, company, description, location, type, salary } = req.body;

    jobModel
      .create({
        title: title,
        company: company,
        description: description,
        location: location,
        type: type,
        salary: salary,
        postedBy: req.user._id,
      })
      .then((data) => {
        res.json({ message: "Job created successfully", data: data });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// 2. get all jobs (anyone) with smart search, filter and pagination
const searchWords = {
  developer: "developer|engineer|programmer|software|frontend|backend|full stack|fullstack|react|node",
  designer: "designer|design|ui|ux|creative|graphic",
  data: "data|analyst|analytics|machine learning|bi ",
  marketing: "marketing|seo|growth|social media|content",
  support: "support|customer|service|helpdesk|help desk",
  devops: "devops|cloud|sre|infrastructure|aws|systems",
  writer: "writer|writing|content|copy|editor",
  sales: "sales|account|business development|sdr",
};

const countryCities = {
  pakistan: "pakistan|lahore|karachi|islamabad|rawalpindi|faisalabad|peshawar|multan",
  usa: "usa|united states|america|new york|california|texas",
  uk: "uk|united kingdom|england|london",
  india: "india|delhi|mumbai|bangalore",
  europe: "europe|emea|germany|france|spain|netherlands",
};

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

app.get("/api/jobs", (req, res, next) => {
  const { search, location, type } = req.query;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 6;

  const and = [];

  if (search && search.trim()) {
    const key = search.trim().toLowerCase();
    const pattern = searchWords[key] || escapeRegex(search.trim());
    and.push({
      $or: [
        { title: { $regex: pattern, $options: "i" } },
        { company: { $regex: pattern, $options: "i" } },
      ],
    });
  }

  if (location && location.trim()) {
    const key = location.trim().toLowerCase();
    const places = countryCities[key] || escapeRegex(location.trim());
    // remote and worldwide jobs fit any location
    and.push({
      $or: [
        { location: { $regex: places, $options: "i" } },
        { location: { $regex: "worldwide|anywhere|remote", $options: "i" } },
        { type: "remote" },
      ],
    });
  }

  if (type) {
    and.push({ type: type });
  }

  const filter = and.length > 0 ? { $and: and } : {};

  jobModel
    .countDocuments(filter)
    .then((total) => {
      return jobModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .then((jobs) => {
          res.json({
            message: "Jobs retrieved successfully",
            total: total,
            page: page,
            totalPages: Math.ceil(total / limit),
            data: jobs,
          });
        });
    })
    .catch((error) => {
      next(error);
    });
});

// 3. get only MY jobs (recruiter)
app.get("/api/my-jobs", protect, authorize("recruiter"), (req, res, next) => {
  jobModel
    .find({ postedBy: req.user._id })
    .sort({ createdAt: -1 })
    .then((data) => {
      res.json({ message: "Your jobs", data: data });
    })
    .catch((error) => {
      next(error);
    });
});

// 4. get one job by id (anyone)
app.get("/api/jobs/:id", (req, res, next) => {
  jobModel
    .findById(req.params.id)
    .populate("postedBy", "name email")
    .then((data) => {
      if (!data) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json({ message: "Job retrieved successfully", data: data });
    })
    .catch((error) => {
      next(error);
    });
});

// 5. update job (only the recruiter who posted it)
app.put("/api/jobs/:id", protect, authorize("recruiter"), (req, res, next) => {
  const { title, company, description, location, type, salary } = req.body;

  jobModel
    .findOneAndUpdate(
      { _id: req.params.id, postedBy: req.user._id },
      { title, company, description, location, type, salary },
      { new: true }
    )
    .then((data) => {
      if (!data) {
        return res.status(404).json({ message: "Job not found or not yours" });
      }
      res.json({ message: "Job updated successfully", data: data });
    })
    .catch((error) => {
      next(error);
    });
});

// 6. delete job (only the recruiter who posted it)
app.delete(
  "/api/jobs/:id",
  protect,
  authorize("recruiter"),
  (req, res, next) => {
    jobModel
      .findOneAndDelete({ _id: req.params.id, postedBy: req.user._id })
      .then((data) => {
        if (!data) {
          return res
            .status(404)
            .json({ message: "Job not found or not yours" });
        }
        res.json({ message: "Job deleted successfully" });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// ================= APPLICATION ROUTES =================

// 1. candidate applies to a job (with an optional PDF resume)
app.post(
  "/api/jobs/:id/apply",
  protect,
  authorize("candidate"),
  upload.single("resume"),
  (req, res, next) => {
    jobModel
      .findById(req.params.id)
      .then((job) => {
        if (!job) {
          return res.status(404).json({ message: "Job not found" });
        }

        return applicationModel
          .create({
            job: job._id,
            applicant: req.user._id,
            coverLetter: req.body.coverLetter,
            resume: req.file ? req.file.filename : "",
          })
          .then((data) => {
            res.json({ message: "Applied successfully", data: data });
          });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// 2. candidate sees MY applications
app.get(
  "/api/my-applications",
  protect,
  authorize("candidate"),
  (req, res, next) => {
    applicationModel
      .find({ applicant: req.user._id })
      .populate("job", "title company location type")
      .sort({ appliedAt: -1 })
      .then((data) => {
        res.json({ message: "Your applications", data: data });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// 3. recruiter sees applicants of MY job
app.get(
  "/api/jobs/:id/applicants",
  protect,
  authorize("recruiter"),
  (req, res, next) => {
    // check the job belongs to this recruiter
    jobModel
      .findOne({ _id: req.params.id, postedBy: req.user._id })
      .then((job) => {
        if (!job) {
          return res
            .status(404)
            .json({ message: "Job not found or not yours" });
        }

        return applicationModel
          .find({ job: job._id })
          .populate("applicant", "name email")
          .sort({ appliedAt: -1 })
          .then((data) => {
            res.json({ message: "Applicants", total: data.length, data: data });
          });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// 4. recruiter changes the status of an application
app.put(
  "/api/applications/:id/status",
  protect,
  authorize("recruiter"),
  validateStatus,
  (req, res, next) => {
    applicationModel
      .findById(req.params.id)
      .populate("job")
      .then((application) => {
        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }

        // the job must belong to this recruiter
        if (application.job.postedBy.toString() !== req.user._id.toString()) {
          return res.status(403).json({ message: "This is not your job" });
        }

        application.status = req.body.status;
        return application.save().then((data) => {
          res.json({ message: "Status updated", data: data });
        });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// ================= ADMIN ROUTES =================

// 1. numbers for the dashboard
app.get("/api/admin/stats", protect, authorize("admin"), (req, res, next) => {
  Promise.all([
    userModel.countDocuments({ role: "candidate" }),
    userModel.countDocuments({ role: "recruiter" }),
    jobModel.countDocuments(),
    applicationModel.countDocuments(),
  ])
    .then(([candidates, recruiters, jobs, applications]) => {
      res.json({
        message: "Stats",
        data: { candidates, recruiters, jobs, applications },
      });
    })
    .catch((error) => {
      next(error);
    });
});

// 2. all users
app.get("/api/admin/users", protect, authorize("admin"), (req, res, next) => {
  userModel
    .find()
    .sort({ _id: -1 })
    .then((data) => {
      res.json({ message: "Users", data: data });
    })
    .catch((error) => {
      next(error);
    });
});

// 3. delete a user (and everything that belongs to that user)
app.delete(
  "/api/admin/users/:id",
  protect,
  authorize("admin"),
  (req, res, next) => {
    userModel
      .findById(req.params.id)
      .then((user) => {
        if (!user) {
          return res.status(404).json({ message: "User not found" });
        }
        if (user.role === "admin") {
          return res.status(400).json({ message: "Admin cannot be deleted" });
        }

        // find this user's jobs, so their applications can be removed too
        return jobModel.find({ postedBy: user._id }).then((jobs) => {
          const jobIds = jobs.map((j) => j._id);

          return applicationModel
            .deleteMany({
              $or: [{ applicant: user._id }, { job: { $in: jobIds } }],
            })
            .then(() => jobModel.deleteMany({ postedBy: user._id }))
            .then(() => userModel.findByIdAndDelete(user._id))
            .then(() => {
              res.json({ message: "User deleted successfully" });
            });
        });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// 4. latest 50 jobs for the admin list
app.get("/api/admin/jobs", protect, authorize("admin"), (req, res, next) => {
  jobModel
    .find()
    .populate("postedBy", "name")
    .sort({ createdAt: -1 })
    .limit(50)
    .then((data) => {
      res.json({ message: "Jobs", data: data });
    })
    .catch((error) => {
      next(error);
    });
});

// 5. delete any job
app.delete(
  "/api/admin/jobs/:id",
  protect,
  authorize("admin"),
  (req, res, next) => {
    applicationModel
      .deleteMany({ job: req.params.id })
      .then(() => jobModel.findByIdAndDelete(req.params.id))
      .then((data) => {
        if (!data) {
          return res.status(404).json({ message: "Job not found" });
        }
        res.json({ message: "Job deleted successfully" });
      })
      .catch((error) => {
        next(error);
      });
  }
);

// ---------- these two MUST stay at the bottom ----------
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
