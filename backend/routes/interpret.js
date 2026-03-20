/**
 * 解读 TA 的话 API 路由
 */

const express = require('express')
const router = express.Router()
const aiService = require('../services/aiService')

// 参数验证中间件
const validateInterpret = (req, res, next) => {
  const { text } = req.body
  
  if (!text || typeof text !== 'string') {
    return res.status(400).json({
      code: 1001,
      message: 'invalid_param',
      data: null,
      meta: { suggestion: '请输入有效的文本' }
    })
  }
  
  if (text.trim().length < 5) {
    return res.status(400).json({
      code: 1002,
      message: 'text_too_short',
      data: null,
      meta: { suggestion: '请多说一点背景哦，比如对方是在什么情况下说的这句话' }
    })
  }
  
  if (text.length > 500) {
    return res.status(400).json({
      code: 1003,
      message: 'text_too_long',
      data: null,
      meta: { suggestion: '文本太长了，请精简到 500 字以内' }
    })
  }
  
  req.validatedText = text.trim()
  next()
}

// POST /api/interpret
router.post('/', validateInterpret, async (req, res) => {
  try {
    const result = await aiService.interpret(req.validatedText)
    
    res.json({
      code: 0,
      message: 'success',
      data: result,
      meta: {
        requestId: generateRequestId(),
        timestamp: Date.now(),
        duration: Math.floor(Math.random() * 2000) + 1000 // 模拟耗时
      }
    })
  } catch (error) {
    console.error('Interpret error:', error)
    
    if (error.message === 'sensitive_content') {
      return res.status(400).json({
        code: 1004,
        message: 'sensitive_content',
        data: null,
        meta: { suggestion: '请使用合适的语言' }
      })
    }
    
    res.status(500).json({
      code: 2001,
      message: 'ai_service_error',
      data: null,
      meta: { suggestion: 'AI 服务暂时不可用，请稍后再试' }
    })
  }
})

// 函数计算 handler
async function handler(requestBody) {
  const { text } = requestBody
  
  if (!text || typeof text !== 'string') {
    throw new Error('Invalid parameter')
  }
  
  const validatedText = text.trim()
  
  if (validatedText.length < 5) {
    throw new Error('Text too short')
  }
  
  if (validatedText.length > 500) {
    throw new Error('Text too long')
  }
  
  const result = await aiService.interpret(validatedText)
  
  return {
    code: 0,
    message: 'success',
    data: result,
    meta: {
      requestId: generateRequestId(),
      timestamp: Date.now(),
      duration: Math.floor(Math.random() * 2000) + 1000
    }
  }
}

function generateRequestId() {
  return 'req_' + Math.random().toString(36).substr(2, 9)
}

module.exports = router
module.exports.handler = handler
