const axios = require("axios");
const LearningPath = require("../models/LearningPath");

exports.generateLearningPath = async (req, res) => {
  try {
    const { skills, goal, daily_study_hours } = req.body;

    console.log("REQ BODY:", req.body);

    // ===== Basic Validation =====
    if (!skills || Object.keys(skills).length === 0) {
      return res.status(400).json({ message: "Skills are required" });
    }

    if (!goal) {
      return res.status(400).json({ message: "Goal is required" });
    }

    if (!daily_study_hours) {
      return res.status(400).json({ message: "Daily study hours required" });
    }

    // ===== Call Hugging Face FastAPI =====
    const aiResponse = await axios.post(
      process.env.AI_ENGINE_URL,
      {
        skills,
        goal,
        daily_study_hours: Number(daily_study_hours)
      },
      {
        headers: {
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    // ===== Save to MongoDB =====
    const newLearningPath = await LearningPath.create({
      user: req.user._id,
      skills,
      goal,
      dailyStudyHours: Number(daily_study_hours),
      aiResponse: aiResponse.data
    });

    // ===== Send Response Back =====
    res.status(201).json({
      message: "Learning path generated successfully",
      data: newLearningPath
    });

  } catch (error) {

    console.log(
      "AI ERROR:",
      error.response?.data || error.message
    );

    res.status(500).json({
      message: "AI generation failed",
      error: error.response?.data || error.message
    });
  }
};

exports.getUserLearningPaths = async (req, res) => {
  try {
    const paths = await LearningPath.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(paths);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch learning paths" });
  }
};
