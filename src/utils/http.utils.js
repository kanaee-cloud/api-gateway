const axios = require('axios');

const httpUtils = {
    get: async (url, config = {}) => {
        try {
            const response = await axios.get(url, config);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error.message;
        }
    },

    post: async (url, data, config = {}) => {
        try {
            const response = await axios.post(url, data, config);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error.message;
        }
    },

    put: async (url, data, config = {}) => {
        try {
            const response = await axios.put(url, data, config);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error.message;
        }
    },

    delete: async (url, config = {}) => {
        try {
            const response = await axios.delete(url, config);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : error.message;
        }
    }
};

module.exports = httpUtils;