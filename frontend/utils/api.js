/**
 * API 调用封装
 */

// 生产环境请替换为实际域名
const BASE_URL = 'https://api.haohaoshuohua.com'

// 请求超时时间 (毫秒)
const TIMEOUT = 30000

/**
 * 通用 API 调用函数
 * @param {string} type - API 类型：interpret|optimize|rescue|analyze
 * @param {string} text - 用户输入文本
 * @returns {Promise<Object>} API 响应数据
 */
export async function callAPI(type, text) {
  // 真实 API 调用
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/api/${type}`,
      method: 'POST',
      header: {
        'Content-Type': 'application/json'
      },
      data: {
        text: text
      },
      timeout: TIMEOUT,
      success: (res) => {
        if (res.statusCode === 200) {
          if (res.data.code === 0) {
            resolve(res.data.data)
          } else {
            reject(new Error(res.data.message || '请求失败'))
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}`))
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || '网络错误'))
      }
    })
  })
}

/**
 * 模拟 API 调用 (用于开发测试)
 * @param {string} type - API 类型
 * @param {string} text - 输入文本
 * @returns {Promise<Object>} 模拟响应
 */
function mockAPI(type, text) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData = {
        interpret: {
          surface: 'TA 觉得你不够重视 TA',
          emotion: '委屈、失落',
          need: '希望你多关心 TA',
          suggestion: '可以回：'对不起我错了，以后我会多注意的''
        },
        optimize: {
          gentle: '你打游戏的时候，我感觉有点被冷落呢',
          serious: '我想和你聊聊，最近我们相处的时间有点少',
          cute: '人家想要你陪嘛~游戏有我好玩吗？'
        },
        rescue: {
          coolDown: '我们先冷静一下好吗？我不想说伤人的话',
          conflict: '核心矛盾不是家务，而是付出不被看见',
          action: '给他倒杯水，说：'我们等下一起列个家务分工表吧''
        },
        analyze: {
          score: 7,
          keywords: ['工作压力', '主动修复', '共同计划'],
          warnings: ['周中交流质量较低'],
          highlights: ['他主动道歉，说明在乎你'],
          suggestions: ['约定每天放下手机聊 15 分钟']
        }
      }
      
      resolve(mockData[type] || {})
    }, 1000)
  })
}

/**
 * 健康检查
 * @returns {Promise<Object>} 服务状态
 */
export async function healthCheck() {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/api/health`,
      method: 'GET',
      timeout: 5000,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 0) {
          resolve(res.data.data)
        } else {
          reject(new Error('服务异常'))
        }
      },
      fail: () => {
        reject(new Error('网络错误'))
      }
    })
  })
}

export default {
  callAPI,
  healthCheck
}
