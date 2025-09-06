const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4000';
const THREADS_SERVICE_URL = process.env.THREADS_SERVICE_URL || 'http://localhost:5000';

module.exports = {
    PORT,
    AUTH_SERVICE_URL,
    THREADS_SERVICE_URL,
};