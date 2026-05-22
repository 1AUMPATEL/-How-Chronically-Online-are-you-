const mongoose = require('mongoose');

const QuizResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  personalityType: {
    type: String,
    required: true,
  },
  roast: {
    type: String,
    required: true,
  },
  advice: {
    type: String,
  },
  categoryScores: [
    {
      subject: String,
      A: Number,
      fullMark: Number,
    }
  ],
  memeIQ: {
    type: Number,
    required: true,
  },
  dangerLevel: {
    type: String,
    required: true,
    enum: ['Safe', 'Moderate', 'High', 'Terminal', 'Compromised'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('QuizResult', QuizResultSchema);
