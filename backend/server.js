import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("❌ MONGODB_URI missing");
  process.exit(1);
}

let db;

async function connectDB() {
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db();
  console.log("✅ MongoDB Connected");
}
connectDB();

/* ---------------- ADD / LOGIN USER ---------------- */
app.post("/addUser", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  const users = db.collection("users");
  let user = await users.findOne({ email });

  if (!user) {
    await users.insertOne({
      email,
      hasPlayed: false,
      score: null,
      createdAt: new Date(),
    });
    return res.json({ hasPlayed: false });
  }

  res.json({
    hasPlayed: user.hasPlayed,
    score: user.score,
  });
});

/* ---------------- SAVE SCORE ---------------- */
app.post("/saveScore", async (req, res) => {
  const { email, score } = req.body;

  if (!email || score === undefined) {
    return res.status(400).json({ message: "Email & score required" });
  }

  const users = db.collection("users");
  const user = await users.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.hasPlayed) {
    return res.status(409).json({
      message: "Already played",
      score: user.score,
    });
  }

  await users.updateOne(
    { email },
    {
      $set: {
        score,
        hasPlayed: true,
        completedAt: new Date(),
      },
    }
  );

  res.json({ message: "Score saved", score });
});

/* ---------------- SERVER ---------------- */
app.listen(PORT, () =>
  console.log(`🚀 Server running http://localhost:${PORT}`)
);
