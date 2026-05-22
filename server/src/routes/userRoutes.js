const express = require('express');
const { getLeaderboard, getDashboardStats } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/leaderboard', getLeaderboard);
router.get('/dashboard/stats', protect, getDashboardStats);

module.exports = router;
