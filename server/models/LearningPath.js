const mongoose = require("mongoose");

const learningPathSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    skills: [
      {
        name: String,
        rating: Number
      }
    ],
    goal: {
      type: String,
      required: true
    },
    dailyStudyHours: {
      type: Number,
      required: true
    },
    aiResponse: {
      type: Object
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("LearningPath", learningPathSchema);
