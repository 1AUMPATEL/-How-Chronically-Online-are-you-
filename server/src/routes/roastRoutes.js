const express = require('express');
const { generateStandaloneRoast } = require('../controllers/roastController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/generate', protect, generateStandaloneRoast);

module.exports = router;
