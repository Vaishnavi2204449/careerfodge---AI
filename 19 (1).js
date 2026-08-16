import api from "./api";

export const getRecommendations = () =>
  api.get("/recommendations");

export const submitAssessment = (data) =>
  api.post("/assessment", data);

export const getLearningPlan = () =>
  api.get("/learning-plan");