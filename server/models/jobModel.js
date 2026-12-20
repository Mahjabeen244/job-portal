const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["full-time", "part-time", "internship", "remote"],
    default: "full-time",
  },
  salary: {
    type: Number,
    default: 0,
  },
  // which recruiter posted this job (links to the User collection)
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const jobModel = mongoose.model("Job", jobSchema);

module.exports = jobModel;
