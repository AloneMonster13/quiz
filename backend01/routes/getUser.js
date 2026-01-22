import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.get("/user/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      email: user.email,
      hasPlayed: user.hasPlayed,
      score: user.score,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
