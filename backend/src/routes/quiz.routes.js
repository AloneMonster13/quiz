const router = require("express").Router();
const controller = require("../controllers/quiz.controller");

router.post("/login", controller.login);
router.post("/submit", controller.submitResult);
router.get("/leaderboard", controller.leaderboard);
router.get("/answers/:email", controller.getAnswers);

module.exports = router;
