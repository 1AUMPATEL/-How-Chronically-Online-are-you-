const express = require('express');
const { submitQuiz, getHistory } = require('../controllers/quizController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/submit', protect, submitQuiz);
router.get('/history', protect, getHistory);

module.exports = router;
