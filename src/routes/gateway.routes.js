const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

// Proxy requests to auth-service
router.use('/auth', authMiddleware, createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true,
}));

// Proxy requests to threads-service
router.use('/threads', authMiddleware, createProxyMiddleware({
    target: process.env.THREADS_SERVICE_URL,
    changeOrigin: true,
}));

module.exports = router;