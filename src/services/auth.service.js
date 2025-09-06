const axios = require('axios');
const config = require('../config/config');

const authServiceUrl = config.AUTH_SERVICE_URL;

const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${authServiceUrl}/register`, userData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

const loginUser = async (credentials) => {
    try {
        const response = await axios.post(`${authServiceUrl}/login`, credentials);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

const getUserProfile = async (token) => {
    try {
        const response = await axios.get(`${authServiceUrl}/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};