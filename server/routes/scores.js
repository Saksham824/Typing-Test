const express = require("express");
const router = express.Router();
const Score = require("../models/Score");

// POST: Save a score
router.post("/", async (req, res) => {
  const { name, wpm, accuracy } = req.body;
  try {
    const newScore = new Score({ name, wpm, accuracy });
    await newScore.save();
    res.status(201).json({ message: "Score saved!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save score." });
  }
});

// GET: Top 10 scores by WPM
router.get("/", async (req, res) => {
  try {
    const scores = await Score.find().sort({ wpm: -1 }).limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch scores." });
  }
});

module.exports = router;
