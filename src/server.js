const express = require('express');
const config = require('./config/config');
const app = require('./app');

const PORT = config.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API Gateway is running on http://localhost:${PORT}`);
});