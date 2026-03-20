/**
 * 应用配置
 * 敏感信息从环境变量读取
 */

module.exports = {
  // 阿里云 ModelStudio API 配置
  modelStudio: {
    apiKey: process.env.MODEL_STUDIO_API_KEY || 'your-api-key-here',
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
    model: 'qwen-plus' // 或 qwen-max, 根据需求选择
  },
  
  // 应用配置
  app: {
    name: '好好说话',
    version: '1.0.0'
  },
  
  // 日志配置
  logging: {
    level: process.env.LOG_LEVEL || 'info'
  }
}
