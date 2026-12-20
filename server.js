require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const port = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.get('/', (req, res) => res.json({ status: 'ok', message: 'Super Health Tracker API is running...' }));
app.get('/api/status', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/health', require('./routes/healthRoutes'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// Basic error handler
app.use((err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    message: err.message || 'Server error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Connect to database and start server
if (process.env.NODE_ENV !== 'production') {
  connectDB().then(() => {
    app.listen(port, () => console.log(`Server started on port ${port}`));
  });
} else {
  connectDB();
}

module.exports = app;
