import mongoose from "mongoose";

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    interests: [String],

    strengths: [String],

    skills: [String],

    recommendations: [String],

    learningPlan: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Assessment", assessmentSchema);