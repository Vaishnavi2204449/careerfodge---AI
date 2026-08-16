import Assessment from "../models/Assessment.js";
import { generateRecommendations } from "../utils/aiEngine.js";

export const analyzeProfile = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      userId: req.user.id,
    });

    if (!assessment) {
      return res.status(404).json({
        message: "Assessment not found",
      });
    }

    const result = generateRecommendations(assessment);

    assessment.recommendations = result.careers;
    assessment.learningPlan = result.learningPlan;

    await assessment.save();

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getRecommendations = async (req, res) => {
  const assessment = await Assessment.findOne({
    userId: req.user.id,
  });

  res.json(assessment?.recommendations || []);
};

export const getLearningPlan = async (req, res) => {
  const assessment = await Assessment.findOne({
    userId: req.user.id,
  });

  res.json(assessment?.learningPlan || []);
};