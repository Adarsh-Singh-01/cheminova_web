const express = require("express");
const router = express.Router();
const { generateLearningPath } = require("../controllers/learningPathController");
const { protect } = require("../middleware/authMiddleware");

// Generate learning path (Protected)
router.post("/generate", protect, generateLearningPath);

module.exports = router;

const { getUserLearningPaths } = require("../controllers/learningPathController");

router.get("/my-paths", protect, getUserLearningPaths);
