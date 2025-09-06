const axios = require('axios');
const config = require('../config/config');

const THREADS_SERVICE_URL = config.THREADS_SERVICE_URL;

const getThreads = async () => {
    try {
        const response = await axios.get(`${THREADS_SERVICE_URL}/threads`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching threads: ' + error.message);
    }
};

const getThreadById = async (id) => {
    try {
        const response = await axios.get(`${THREADS_SERVICE_URL}/threads/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching thread: ' + error.message);
    }
};

const createThread = async (threadData) => {
    try {
        const response = await axios.post(`${THREADS_SERVICE_URL}/threads`, threadData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating thread: ' + error.message);
    }
};

module.exports = {
    getThreads,
    getThreadById,
    createThread,
};