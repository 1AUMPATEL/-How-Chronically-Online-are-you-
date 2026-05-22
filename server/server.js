require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./src/config/db');
const errorHandler = require('./src/middlewares/errorMiddleware');
const apiLimiter = require('./src/middlewares/rateLimiter');

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

// HTTP request logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Apply rate limiting to all requests
app.use('/api/', apiLimiter);

// Mount routers
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/quiz', require('./src/routes/quizRoutes'));
app.use('/api/roast', require('./src/routes/roastRoutes'));
// Mount user/dashboard/leaderboard routes to root api to match requirements
app.use('/api', require('./src/routes/userRoutes'));

// Error handler middleware (must be after routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
