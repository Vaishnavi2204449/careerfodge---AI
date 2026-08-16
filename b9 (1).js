import Assessment from "../models/Assessment.js";

export const saveAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.create({
      userId: req.user.id,
      ...req.body,
    });

    res.status(201).json(assessment);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      userId: req.user.id,
    });

    res.json(assessment);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};