/**
 * AI 服务 - 调用阿里云 ModelStudio API
 */
require('dotenv').config();
const { prompts, parameters } = require('../prompts');

// 使用已验证可用的 API Key（翔哥已充值）
const API_KEY = process.env.MODEL_STUDIO_API_KEY || 'sk-69ed17549d5e45618259e2819000d83c';
const API_URL = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';  // 使用 OpenAI 兼容端点

/**
 * 调用 AI API
 * @param {string} prompt - 提示词
 * @param {object} options - 配置选项
 * @returns {Promise<string>} AI 返回结果
 */
async function callAI(prompt, options = {}) {
  const {
    temperature = 0.7,
    max_tokens = 150
  } = options;
  
  try {
    console.log('🔵 调用 AI API:', API_URL);
    console.log('🔵 提示词长度:', prompt.length);
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen3.5-plus',
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature,
        max_tokens
      })
    });
    
    console.log('🔵 响应状态:', response.status);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API 调用失败');
    }
    
    const data = await response.json();
    console.log('🔵 AI 响应:', data.choices?.[0]?.message?.content?.substring(0, 50));
    return data.choices?.[0]?.message?.content || '暂无回复';
    
  } catch (error) {
    console.error('AI API 调用错误:', error);
    throw error;
  }
}

/**
 * 解读 TA 的话
 * @param {string} text - 对方的话
 */
async function interpret(text) {
  const prompt = prompts.interpret.replace('{user_input}', text);
  return await callAI(prompt, parameters.interpret);
}

/**
 * 优化我的话
 * @param {string} text - 用户原话
 */
async function optimize(text) {
  const prompt = prompts.optimize.replace('{user_input}', text);
  return await callAI(prompt, parameters.optimize);
}

/**
 * 吵架急救包
 * @param {string} text - 争吵描述
 */
async function rescue(text) {
  const prompt = prompts.rescue.replace('{user_input}', text);
  return await callAI(prompt, parameters.rescue);
}

/**
 * 沟通日记分析
 * @param {string} text - 沟通记录
 */
async function analyze(text) {
  const prompt = prompts.analyze.replace('{user_input}', text);
  return await callAI(prompt, parameters.analyze);
}

module.exports = { callAI, interpret, optimize, rescue, analyze };
