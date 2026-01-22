const User = require("../models/User");

// Login or get user
exports.login = async (req, res) => {
  const { email } = req.body;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  res.json({
    email: user.email,
    hasPlayed: user.hasPlayed,
    score: user.score,
  });
};

// Submit final result (ONLY ONCE)
exports.submitResult = async (req, res) => {
  const { email, score, answers } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.hasPlayed) {
    return res.status(403).json({ message: "Already played" });
  }

  user.score = score;
  user.answers = answers;
  user.hasPlayed = true;

  await user.save();

  res.json({ message: "Score saved" });
};

// Get leaderboard
exports.leaderboard = async (req, res) => {
  const users = await User.find({ hasPlayed: true })
    .sort({ score: -1, createdAt: 1 })
    .select("email score createdAt");

  res.json(users);
};

// Get user answers
exports.getAnswers = async (req, res) => {
  const { email } = req.params;

  const user = await User.findOne({ email });

  if (!user || !user.hasPlayed) {
    return res.status(404).json({ message: "No data" });
  }

  res.json({
    answers: user.answers,
    score: user.score,
  });
};
