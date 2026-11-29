/**
 * Vercel 入口：把 Express 应用交给 Serverless Function 托管
 * vercel.json 中所有请求都会被转发到这里
 */
module.exports = require('../app');
