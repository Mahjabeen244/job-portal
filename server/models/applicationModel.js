const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  // which job
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
  // which candidate
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  coverLetter: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    enum: ["pending", "shortlisted", "rejected"],
    default: "pending",
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  resume: {
    type: String,
    default: "",
  },
});

// one candidate can apply to one job only once
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

const applicationModel = mongoose.model("Application", applicationSchema);

module.exports = applicationModel;
