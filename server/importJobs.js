require("dotenv").config();
const mongoose = require("mongoose");
const userModel = require("./models/userModel");
const jobModel = require("./models/jobModel");

// removes html tags from the description
function clean(text) {
  return (text || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 1500);
}

// finds a number in text like "$80k - $100k"
function getSalary(text) {
  const match = (text || "").replace(/,/g, "").match(/\d+/);
  if (!match) return 0;
  const n = Number(match[0]);
  return text.toLowerCase().includes("k") && n < 1000 ? n * 1000 : n;
}

function mapType(t) {
  if (t === "internship") return "internship";
  if (t === "part_time") return "part-time";
  if (t === "contract" || t === "freelance") return "remote";
  return "full-time";
}

let recruiter;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => userModel.findOne({ email: "rec@test.com" }))
  .then((rec) => {
    recruiter = rec;
    return fetch("https://remotive.com/api/remote-jobs?limit=50");
  })
  .then((res) => res.json())
  .then((result) => {
    const jobs = result.jobs.map((j) => ({
      title: j.title,
      company: j.company_name,
      description: clean(j.description) || j.title + " at " + j.company_name,
      location: j.candidate_required_location || "Remote",
      type: mapType(j.job_type),
      salary: getSalary(j.salary),
      postedBy: recruiter._id,
    }));
    return jobModel.insertMany(jobs);
  })
  .then((data) => {
    console.log(data.length + " real jobs added");
    process.exit(0);
  })
  .catch((error) => {
    console.log("Import error:", error.message);
    process.exit(1);
  });
