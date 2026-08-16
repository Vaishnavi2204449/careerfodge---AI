import express from "express";
import auth from "../middleware/auth.js";
import {
  analyzeProfile,
  getRecommendations,
  getLearningPlan,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/analyze", auth, analyzeProfile);

router.get("/recommendations", auth, getRecommendations);

router.get("/learning-plan", auth, getLearningPlan);

export default router;