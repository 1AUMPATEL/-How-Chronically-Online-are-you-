const QuizResult = require('../models/QuizResult');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get global leaderboard
// @route   GET /api/leaderboard
// @access  Public
exports.getLeaderboard = async (req, res, next) => {
  try {
    // Get top 10 highest scores
    const leaderboard = await QuizResult.find()
      .sort({ score: -1 })
      .limit(10)
      .populate('userId', 'username');

    // Format data
    const formattedData = leaderboard.map((item, index) => ({
      rank: index + 1,
      name: item.userId ? item.userId.username : 'Unknown Entity',
      score: item.score,
      title: item.personalityType,
    }));

    res.status(200).json({
      success: true,
      data: formattedData,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get dashboard stats for a user
// @route   GET /api/dashboard/stats
// @access  Private
exports.getDashboardStats = async (req, res, next) => {
  try {
    const results = await QuizResult.find({ userId: req.user.id }).sort({ createdAt: 1 });
    
    // Map data for charts
    const chartData = results.map(r => ({
      date: new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: r.score,
    }));

    // Recent logs
    const recentLogs = results.slice(-5).reverse().map(r => ({
      date: new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: r.score,
      type: r.dangerLevel,
    }));

    // Current status (latest)
    const latestResult = results.length > 0 ? results[results.length - 1] : null;

    res.status(200).json({
      success: true,
      data: {
        chartData,
        recentLogs,
        currentStatus: latestResult ? {
          dangerLevel: latestResult.dangerLevel,
          personalityType: latestResult.personalityType,
          advice: latestResult.advice,
        } : null
      },
    });
  } catch (err) {
    next(err);
  }
};
