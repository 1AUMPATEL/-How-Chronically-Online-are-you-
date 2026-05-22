const QuizResult = require('../models/QuizResult');
const ErrorResponse = require('../utils/errorResponse');
const { calculateScore } = require('../utils/scoring');
const { generateRoast } = require('../services/openaiService');

// @desc    Submit quiz answers and generate result
// @route   POST /api/quiz/submit
// @access  Private
exports.submitQuiz = async (req, res, next) => {
  try {
    const { answers } = req.body; // Array of { category, value }

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return next(new ErrorResponse('Please provide valid quiz answers', 400));
    }

    // 1. Calculate Score
    const { score, categoryScores } = calculateScore(answers);

    // 2. Generate AI Roast and Archetype
    const aiData = await generateRoast(score, categoryScores);

    // 3. Save to Database
    const quizResult = await QuizResult.create({
      userId: req.user.id,
      score,
      categoryScores,
      personalityType: aiData.personalityType,
      roast: aiData.roast,
      advice: aiData.advice,
      memeIQ: parseInt(aiData.memeIQ, 10) || 50,
      dangerLevel: aiData.dangerLevel,
    });

    res.status(201).json({
      success: true,
      data: quizResult,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's quiz history
// @route   GET /api/quiz/history
// @access  Private
exports.getHistory = async (req, res, next) => {
  try {
    const results = await QuizResult.find({ userId: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (err) {
    next(err);
  }
};
