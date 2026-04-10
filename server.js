const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// 1. Load environment variables
dotenv.config();

// 2. Connect to Database (Currently being bypassed/handled in config)
connectDB();

const app = express();

// 3. Middleware
app.use(cors()); // Allows your frontend to talk to your backend
app.use(express.json()); // Allows the server to accept JSON data in the body
app.use(express.urlencoded({ extended: false }));

// 4. Routes
// These link the URLs to your controllers
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/activities', require('./routes/activityRoutes'));

// 5. Basic Test Route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'The Footprint Logger server is alive!',
    status: 'Operational'
  });
});

// 6. Global Error Handler Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// 7. Initialize Port and Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});