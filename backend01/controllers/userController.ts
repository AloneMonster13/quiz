// import { Request, Response } from "express";
// import { User } from "../models/User";

// // Add or get user
// export const addOrGetUser = async (req: Request, res: Response) => {
//   const { email } = req.body;

//   if (!email) return res.status(400).json({ message: "Email required" });

//   try {
//     let user = await User.findOne({ email });

//     if (!user) {
//       user = new User({ email });
//       await user.save();
//       return res.json({ message: "New user created", user, hasPlayed: false });
//     }

//     return res.json({
//       message: "User exists",
//       user,
//       hasPlayed: user.hasPlayed,
//       score: user.score,
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// // Save score after quiz
// export const saveScore = async (req: Request, res: Response) => {
//   const { email, score, totalQuestions, answers } = req.body;

//   if (!email || score === undefined || !totalQuestions)
//     return res.status(400).json({ message: "Email, score, totalQuestions required" });

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (user.hasPlayed) {
//       return res.status(409).json({ message: "Already played", score: user.score });
//     }

//     const percentage = Math.round((score / totalQuestions) * 100);

//     user.score = score;
//     user.totalQuestions = totalQuestions;
//     user.percentage = percentage;
//     user.answers = answers;
//     user.hasPlayed = true;
//     user.createdAt = new Date();

//     await user.save();

//     res.json({ message: "Score saved", user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Get leaderboard
// export const getLeaderboard = async (req: Request, res: Response) => {
//   try {
//     const leaderboard = await User.find()
//       .sort({ score: -1, createdAt: 1 })
//       .limit(50);
//     res.json({ leaderboard });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

import { Request, Response } from "express";
import { User } from "../models/User";

// ✅ Add or get user
export const addOrGetUser = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: "Email required" });

  try {
    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ email });
      await user.save();
      return res.status(201).json({ message: "New user created", user, hasPlayed: false });
    }

    return res.json({
      message: "User exists",
      user,
      hasPlayed: user.hasPlayed,
      score: user.score,
    });
  } catch (err) {
    console.error("addOrGetUser error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Save score after quiz
export const saveScore = async (req: Request, res: Response) => {
  const { email, score, totalQuestions, answers } = req.body;

  if (!email || score === undefined || !totalQuestions)
    return res.status(400).json({ message: "Email, score, totalQuestions required" });

  try {
    let user = await User.findOne({ email });

    // If user not found, create a new user automatically
    if (!user) {
      user = new User({ email });
    }

    // Block multiple attempts
    if (user.hasPlayed) {
      return res.status(409).json({ message: "You have already played", score: user.score });
    }

    const percentage = Math.round((score / totalQuestions) * 100);

    // Save all quiz data
    user.score = score;
    user.totalQuestions = totalQuestions;
    user.percentage = percentage;
    user.answers = answers || [];
    user.hasPlayed = true;
    user.createdAt = new Date();

    await user.save();

    return res.status(200).json({ message: "Score saved successfully", user });
  } catch (err) {
    console.error("saveScore error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get top leaderboard
export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    const leaderboard = await User.find()
      .sort({ score: -1, createdAt: 1 })
      .limit(50);
    res.json({ leaderboard });
  } catch (err) {
    console.error("getLeaderboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
