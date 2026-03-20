/**
 * 好好说话小程序后端服务
 * 阿里云函数计算入口
 */

require('dotenv').config()

const express = require('express')
const app = express()

// 中间件
app.use(express.json())

// 允许跨域 (开发环境)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

// 导入路由
const interpretRoute = require('./routes/interpret')
const optimizeRoute = require('./routes/optimize')
const rescueRoute = require('./routes/rescue')
const analyzeRoute = require('./routes/analyze')

// 注册路由
app.use('/api/interpret', interpretRoute)
app.use('/api/optimize', optimizeRoute)
app.use('/api/rescue', rescueRoute)
app.use('/api/analyze', analyzeRoute)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    code: 0,
    message: 'success',
    data: {
      status: 'ok',
      version: '1.0.0',
      timestamp: Date.now()
    }
  })
})

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    data: null
  })
})

// 错误处理
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(500).json({
    code: 9999,
    message: 'Internal Server Error',
    data: null
  })
})

// 本地开发启动
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

// 阿里云函数计算入口
module.exports.handler = async (event, context) => {
  return new Promise((resolve, reject) => {
    // 解析请求
    const req = {
      method: event.httpMethod,
      path: event.path,
      headers: event.headers,
      body: event.body ? JSON.parse(event.body) : {},
      query: event.queryParameters
    }
    
    // 创建响应对象
    const res = {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: null
    }
    
    // 简单路由处理
    const path = req.path
    const method = req.method
    
    try {
      if (path === '/api/health' && method === 'GET') {
        res.body = JSON.stringify({
          code: 0,
          message: 'success',
          data: { status: 'ok', version: '1.0.0', timestamp: Date.now() }
        })
      } else if (path === '/api/interpret' && method === 'POST') {
        const result = await interpretRoute.handler(req.body)
        res.body = JSON.stringify(result)
      } else if (path === '/api/optimize' && method === 'POST') {
        const result = await optimizeRoute.handler(req.body)
        res.body = JSON.stringify(result)
      } else if (path === '/api/rescue' && method === 'POST') {
        const result = await rescueRoute.handler(req.body)
        res.body = JSON.stringify(result)
      } else if (path === '/api/analyze' && method === 'POST') {
        const result = await analyzeRoute.handler(req.body)
        res.body = JSON.stringify(result)
      } else {
        res.statusCode = 404
        res.body = JSON.stringify({ code: 404, message: 'Not Found', data: null })
      }
    } catch (error) {
      console.error('Handler error:', error)
      res.statusCode = 500
      res.body = JSON.stringify({ code: 9999, message: error.message, data: null })
    }
    
    resolve(res)
  })
}
