/**
 * 后端主入口 - 好好说话小程序 API
 */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 导入路由
const interpretRoute = require('./routes/interpret');
const optimizeRoute = require('./routes/optimize');
const rescueRoute = require('./routes/rescue');
const analyzeRoute = require('./routes/analyze');

// API 路由
app.use('/api/interpret', interpretRoute);
app.use('/api/optimize', optimizeRoute);
app.use('/api/rescue', rescueRoute);
app.use('/api/analyze', analyzeRoute);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务
app.listen(PORT, () => {
  console.log(`🚀 好好说话 API 服务已启动 on port ${PORT}`);
  console.log(`📍 健康检查：http://localhost:${PORT}/health`);
});

module.exports = app;
