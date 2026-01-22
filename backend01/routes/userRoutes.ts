import express from "express";
import { addUser, saveScore, getLeaderboard } from "../controllers/userController";

const router = express.Router();

router.post("/addUser", addUser);
router.post("/saveScore", saveScore);
router.get("/leaderboard", getLeaderboard);

export default router;
