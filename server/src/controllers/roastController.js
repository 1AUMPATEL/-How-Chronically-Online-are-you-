const { generateRoast } = require('../services/openaiService');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Generate a standalone roast (testing purposes)
// @route   POST /api/roast/generate
// @access  Private
exports.generateStandaloneRoast = async (req, res, next) => {
  try {
    const { score, categoryScores } = req.body;

    if (!score || !categoryScores) {
      return next(new ErrorResponse('Please provide score and categoryScores', 400));
    }

    const aiData = await generateRoast(score, categoryScores);

    res.status(200).json({
      success: true,
      data: aiData,
    });
  } catch (err) {
    next(err);
  }
};
