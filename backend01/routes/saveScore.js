import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/save-score", async (req, res) => {
  try {
    const { email, score } = req.body;

    if (!email || score === undefined) {
      return res.status(400).json({ message: "Missing email or score" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ❌ Block second attempt
    if (user.hasPlayed) {
      return res.status(409).json({
        message: "You have already played this quiz",
      });
    }

    user.score = score;
    user.hasPlayed = true;
    await user.save();

    res.json({
      message: "Score saved successfully",
      score: user.score,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
