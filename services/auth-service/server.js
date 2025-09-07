const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'auth-service',
    timestamp: new Date().toISOString() 
  });
});

// Auth routes
app.get('/api/auth/status', (req, res) => {
  res.json({ 
    message: 'Auth service is running',
    endpoints: [
      'GET /health',
      'GET /api/auth/status',
      'POST /api/auth/login',
      'POST /api/auth/register'
    ]
  });
});

app.post('/api/auth/login', (req, res) => {
  // Mock login response
  res.json({
    success: true,
    message: 'Mock login successful',
    token: 'mock-jwt-token',
    user: {
      id: '1',
      email: req.body.email || 'demo@mediaid.com',
      role: 'patient'
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  // Mock registration response
  res.json({
    success: true,
    message: 'Mock registration successful',
    user: {
      id: '1',
      email: req.body.email || 'demo@mediaid.com',
      role: 'patient'
    }
  });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`Auth service running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
