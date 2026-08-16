import express from "express";
import auth from "../middleware/auth.js";
import {
  saveAssessment,
  getAssessment,
} from "../controllers/assessmentController.js";

const router = express.Router();

router.post("/", auth, saveAssessment);

router.get("/", auth, getAssessment);

export default router;