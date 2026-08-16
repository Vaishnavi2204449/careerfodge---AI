export const generateRecommendations = (assessment) => {
  const careers = [];
  const learningPlan = [];

  const interests = assessment.interests || [];
  const skills = assessment.skills || [];

  if (
    interests.includes("Programming") ||
    interests.includes("Artificial Intelligence")
  ) {
    careers.push({
      title: "AI Engineer",
      score: 96,
    });

    learningPlan.push(
      "Learn JavaScript",
      "Master Python",
      "Study Machine Learning",
      "Build AI Projects",
      "Learn Deep Learning"
    );
  }

  if (interests.includes("Data Science")) {
    careers.push({
      title: "Data Scientist",
      score: 92,
    });

    learningPlan.push(
      "Statistics",
      "Python",
      "Pandas",
      "SQL",
      "Power BI"
    );
  }

  if (interests.includes("Design")) {
    careers.push({
      title: "UI/UX Designer",
      score: 90,
    });

    learningPlan.push(
      "Figma",
      "Wireframing",
      "UX Research",
      "Prototyping"
    );
  }

  if (careers.length === 0) {
    careers.push({
      title: "Software Developer",
      score: 85,
    });

    learningPlan.push(
      "Programming Fundamentals",
      "Git & GitHub",
      "React",
      "Node.js"
    );
  }

  return {
    careers,
    skills,
    learningPlan,
  };
};