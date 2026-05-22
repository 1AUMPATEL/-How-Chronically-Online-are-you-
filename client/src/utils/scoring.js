export const calculateScore = (answers, quizData) => {
  // Weights:
  // Sleep: 25%
  // Screen Time: 25%
  // Behavior: 20%
  // Internet Culture: 15%
  // Attention Span: 10%
  // Social Life: 5%

  const weights = {
    'Sleep': 0.25,
    'Screen Time': 0.25,
    'Behavior': 0.20,
    'Internet Culture': 0.15,
    'Attention Span': 0.10,
    'Social Life': 0.05
  };

  const categoryScores = {};
  const categoryCounts = {};

  // Initialize
  Object.keys(weights).forEach(cat => {
    categoryScores[cat] = 0;
    categoryCounts[cat] = 0;
  });

  // Sum scores per category
  quizData.forEach(q => {
    if (answers[q.id] !== undefined) {
      categoryScores[q.category] += answers[q.id];
      categoryCounts[q.category] += 1;
    }
  });

  // Calculate final weighted score
  let finalScore = 0;
  let radarData = [];

  Object.keys(weights).forEach(cat => {
    if (categoryCounts[cat] > 0) {
      // Normalize to 0-100
      const normalizedScore = categoryScores[cat] / categoryCounts[cat];
      
      radarData.push({
        subject: cat,
        A: Math.round(normalizedScore),
        fullMark: 100,
      });

      finalScore += normalizedScore * weights[cat];
    }
  });

  return {
    score: Math.round(finalScore),
    categoryScores: radarData
  };
};
