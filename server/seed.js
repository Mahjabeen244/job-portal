require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userModel = require("./models/userModel");
const jobModel = require("./models/jobModel");

const titles = ["React Developer", "Node.js Developer", "Full Stack Developer", "UI/UX Designer", "Data Analyst", "Python Developer", "DevOps Engineer", "Mobile App Developer", "QA Engineer", "Project Manager", "Digital Marketer", "Content Writer"];
const companies = ["Tech Solutions", "CodeCraft", "NextGen Systems", "Pixel Studio", "DataWorks", "CloudNine", "Bright Labs", "Alpha Soft"];
const locations = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Peshawar", "Multan", "Remote"];
const types = ["full-time", "part-time", "internship", "remote"];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    // find the recruiter, or create one if missing
    return userModel.findOne({ email: "rec@test.com" }).then((rec) => {
      if (rec) return rec;
      return bcrypt.hash("123456", 10).then((hash) =>
        userModel.create({ name: "Test Recruiter", email: "rec@test.com", password: hash, role: "recruiter" })
      );
    });
  })
  .then((recruiter) => {
    const jobs = [];
    for (let i = 0; i < 30; i++) {
      const title = pick(titles);
      const company = pick(companies);
      jobs.push({
        title: title,
        company: company,
        description: company + " is hiring a " + title + ". You will work with a friendly team, build real projects and grow your skills. Good communication and teamwork are required.",
        location: pick(locations),
        type: pick(types),
        salary: Math.round((30000 + Math.random() * 220000) / 5000) * 5000,
        postedBy: recruiter._id,
      });
    }
    return jobModel.insertMany(jobs);
  })
  .then((data) => {
    console.log(data.length + " jobs added");
    process.exit(0);
  })
  .catch((error) => {
    console.log("Seed error:", error.message);
    process.exit(1);
  });
