/**
 * API 测试脚本
 * 用于本地测试后端 API
 */

const http = require('http')

const BASE_URL = 'http://localhost:3000'

function testAPI(type, data) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/${type}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }
    
    const req = http.request(options, (res) => {
      let body = ''
      res.on('data', chunk => body += chunk)
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          data: JSON.parse(body)
        })
      })
    })
    
    req.on('error', reject)
    req.write(JSON.stringify(data))
    req.end()
  })
}

async function runTests() {
  console.log('🚀 开始测试 API...\n')
  
  // 测试解读 API
  try {
    console.log('1. 测试解读 TA 的话')
    const interpretResult = await testAPI('interpret', { 
      text: '你都不记得我生日' 
    })
    console.log('响应:', JSON.stringify(interpretResult, null, 2))
  } catch (error) {
    console.log('解读 API 错误:', error.message)
  }
  
  // 测试优化 API
  try {
    console.log('\n2. 测试优化我的话')
    const optimizeResult = await testAPI('optimize', {
      text: '你总是打游戏不理我'
    })
    console.log('响应:', JSON.stringify(optimizeResult, null, 2))
  } catch (error) {
    console.log('优化 API 错误:', error.message)
  }
  
  // 测试急救 API
  try {
    console.log('\n3. 测试吵架急救包')
    const rescueResult = await testAPI('rescue', {
      text: '我们因为做家务的事吵起来了'
    })
    console.log('响应:', JSON.stringify(rescueResult, null, 2))
  } catch (error) {
    console.log('急救 API 错误:', error.message)
  }
  
  // 测试分析 API
  try {
    console.log('\n4. 测试沟通日记分析')
    const analyzeResult = await testAPI('analyze', {
      text: '这周我们聊了这些：周一他说工作好累，周二我们吵架了'
    })
    console.log('响应:', JSON.stringify(analyzeResult, null, 2))
  } catch (error) {
    console.log('分析 API 错误:', error.message)
  }
  
  // 测试健康检查
  try {
    console.log('\n5. 测试健康检查')
    const healthResult = await testAPI('health', {})
    console.log('响应:', JSON.stringify(healthResult, null, 2))
  } catch (error) {
    console.log('健康检查错误:', error.message)
  }
}

// 只有在直接运行时才测试
if (require.main === module) {
  runTests()
}

module.exports = { testAPI, runTests }
