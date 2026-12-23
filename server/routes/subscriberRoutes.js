const express = require("express");
const router = express.Router();
const Subscriber = require("../models/subscriberModel");

router.post("/", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "You are already subscribed!" });
    }

    await Subscriber.create({ email });
    return res.status(201).json({ message: "Subscribed! You'll get daily job alerts." });
  } catch (err) {
    console.error("Subscribe error:", err.message);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

module.exports = router;
