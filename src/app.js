const express = require('express');
const gatewayRoutes = require('./routes/gateway.routes');
const authMiddleware = require('./middleware/auth.middleware');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Authentication middleware
app.use(authMiddleware);

// Routes
app.use('/', gatewayRoutes);

module.exports = app;