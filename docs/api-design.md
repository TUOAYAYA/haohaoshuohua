# 「好好说话」小程序 - API 设计文档

**版本：** v1.0  
**日期：** 2026-03-19  
**基础 URL:** `https://api.haohaoshuohua.com` (生产环境)

---

## 一、接口总览

| 接口 | 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|------|
| 解读 TA 的话 | POST | `/api/interpret` | 分析对方话语 | 否 (MVP) |
| 优化我的话 | POST | `/api/optimize` | 优化表达方式 | 否 (MVP) |
| 吵架急救包 | POST | `/api/rescue` | 紧急矛盾处理 | 否 (MVP) |
| 沟通日记分析 | POST | `/api/analyze` | 关系健康分析 | 否 (MVP) |
| 健康检查 | GET | `/api/health` | 服务状态检查 | 否 |

---

## 二、接口详情

### 2.1 解读 TA 的话

**功能：** 分析对方话语的表面意思、情绪、需求和建议

**请求：**
```http
POST /api/interpret
Content-Type: application/json

{
  "text": "你都不记得我生日"
}
```

**请求参数：**
| 参数 | 类型 | 必填 | 说明 | 限制 |
|------|------|------|------|------|
| text | string | 是 | 对方的话语 | 5-500 字 |

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "surface": "他觉得你忘记了他的生日",
    "emotion": "委屈、失落",
    "need": "希望你重视他、记住重要日子",
    "suggestion": "可以回：'对不起我真的记错了，明天给你补过好不好？'"
  },
  "meta": {
    "requestId": "req_abc123",
    "timestamp": 1710849600000,
    "duration": 1250
  }
}
```

**响应字段：**
| 字段 | 类型 | 说明 |
|------|------|------|
| surface | string | 表面意思 (1 句话) |
| emotion | string | 真实情绪 (1-2 个词) |
| need | string | 潜在需求 (1 句话) |
| suggestion | string | 回复建议 (1 句话) |

---

### 2.2 优化我的话

**功能：** 将用户原话优化为 3 个版本 (温和/认真/撒娇)

**请求：**
```http
POST /api/optimize
Content-Type: application/json

{
  "text": "你总是打游戏不理我"
}
```

**请求参数：**
| 参数 | 类型 | 必填 | 说明 | 限制 |
|------|------|------|------|------|
| text | string | 是 | 用户原话 | 5-500 字 |

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "gentle": "你打游戏的时候，我感觉有点被冷落呢",
    "serious": "我想和你聊聊，最近我们相处的时间有点少，我有点担心",
    "cute": "人家想要你陪嘛~游戏有我好玩吗？"
  },
  "meta": {
    "requestId": "req_def456",
    "timestamp": 1710849600000,
    "duration": 1580
  }
}
```

**响应字段：**
| 字段 | 类型 | 说明 |
|------|------|------|
| gentle | string | 温和版 (适合日常) |
| serious | string | 认真版 (适合严肃谈话) |
| cute | string | 撒娇版 (适合亲密时刻) |

---

### 2.3 吵架急救包

**功能：** 提供降温话术、矛盾分析和行动建议

**请求：**
```http
POST /api/rescue
Content-Type: application/json

{
  "text": "我们因为做家务的事吵起来了，他说我懒得要命"
}
```

**请求参数：**
| 参数 | 类型 | 必填 | 说明 | 限制 |
|------|------|------|------|------|
| text | string | 是 | 争吵描述 | 10-1000 字 |

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "coolDown": "我们先冷静一下好吗？我不想说伤人的话",
    "conflict": "核心矛盾不是家务，而是他觉得付出不被看见",
    "action": "给他倒杯水，说：'我们等下一起列个家务分工表吧'"
  },
  "meta": {
    "requestId": "req_ghi789",
    "timestamp": 1710849600000,
    "duration": 1100
  }
}
```

**响应字段：**
| 字段 | 类型 | 说明 |
|------|------|------|
| coolDown | string | 降温话术 (立刻能用) |
| conflict | string | 核心矛盾 (1 句话点破) |
| action | string | 下一步行动 (具体可执行) |

---

### 2.4 沟通日记分析

**功能：** 分析一段时期的沟通记录，给出关系健康报告

**请求：**
```http
POST /api/analyze
Content-Type: application/json

{
  "text": "这周我们聊了这些：\n周一：他说工作好累\n周二：我问他要不要一起看电影，他说没空\n周三：我们因为小事吵了一架\n周四：他主动道歉了\n周五：一起吃了饭，气氛还不错\n周六：各玩各的手机\n周日：计划了下周出去旅行"
}
```

**请求参数：**
| 参数 | 类型 | 必填 | 说明 | 限制 |
|------|------|------|------|------|
| text | string | 是 | 沟通记录 | 20-2000 字 |

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "score": 7,
    "keywords": ["工作压力", "主动修复", "共同计划"],
    "warnings": [
      "周中交流质量较低",
      "存在各玩各手机的情况"
    ],
    "highlights": [
      "他主动道歉，说明在乎你",
      "有共同计划是好事"
    ],
    "suggestions": [
      "约定每天放下手机聊 15 分钟",
      "旅行是增进感情的好机会，好好准备",
      "他工作压力大时，多给些空间"
    ]
  },
  "meta": {
    "requestId": "req_jkl012",
    "timestamp": 1710849600000,
    "duration": 2100
  }
}
```

**响应字段：**
| 字段 | 类型 | 说明 |
|------|------|------|
| score | number | 健康度评分 (1-10) |
| keywords | string[] | 本周关键词 (2-3 个) |
| warnings | string[] | 需要注意 (最多 3 点) |
| highlights | string[] | 做得好的 (最多 2 点) |
| suggestions | string[] | 小建议 (最多 3 条) |

---

### 2.5 健康检查

**功能：** 检查服务状态

**请求：**
```http
GET /api/health
```

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "status": "ok",
    "version": "1.0.0",
    "timestamp": 1710849600000
  }
}
```

---

## 三、错误码设计

### 3.1 通用错误码

| Code | Message | 说明 | 处理建议 |
|------|---------|------|----------|
| 0 | success | 成功 | - |
| 1001 | invalid_param | 参数错误 | 检查输入格式 |
| 1002 | text_too_short | 文本太短 | 提示用户多说一点 |
| 1003 | text_too_long | 文本太长 | 截断或提示用户精简 |
| 1004 | sensitive_content | 敏感内容 | 拒绝服务，提示合规 |
| 2001 | ai_service_error | AI 服务异常 | 重试或稍后再试 |
| 2002 | ai_timeout | AI 超时 | 重试或稍后再试 |
| 3001 | rate_limit | 请求超限 | 稍后再试 |
| 9999 | unknown_error | 未知错误 | 联系技术支持 |

### 3.2 错误响应示例

```json
{
  "code": 1002,
  "message": "text_too_short",
  "data": null,
  "meta": {
    "requestId": "req_err001",
    "timestamp": 1710849600000,
    "suggestion": "请多说一点背景哦，比如对方是在什么情况下说的这句话"
  }
}
```

---

## 四、请求规范

### 4.1 请求头

```http
Content-Type: application/json
X-Request-ID: <uuid>          # 可选，用于链路追踪
X-Client-Version: 1.0.0       # 客户端版本
```

### 4.2 字符编码
- 请求：UTF-8
- 响应：UTF-8

### 4.3 超时设置
- 连接超时：5 秒
- 读取超时：30 秒 (AI 调用可能较慢)

---

## 五、限流策略

### 5.1 MVP 阶段限流

| 维度 | 限制 | 说明 |
|------|------|------|
| 单 IP | 60 次/分钟 | 防刷 |
| 单用户 | 10 次/分钟 | 正常用户足够 |
| 总 QPS | 100 | 函数计算保护 |

### 5.2 限流响应

```json
{
  "code": 3001,
  "message": "rate_limit",
  "data": null,
  "meta": {
    "retryAfter": 60  // 建议重试时间 (秒)
  }
}
```

---

## 六、数据格式规范

### 6.1 时间格式
- 时间戳：毫秒级 Unix 时间戳 (如 `1710849600000`)
- ISO 8601：`2026-03-19T12:00:00.000Z`

### 6.2 文本格式
- 去除首尾空白
- 支持换行符 (`\n`)
- 最大长度：2000 字 (分析接口)

---

## 七、版本管理

### 7.1 URL 版本化
```
/api/v1/interpret    # v1 版本
/api/v2/interpret    # v2 版本 (未来)
```

### 7.2 版本兼容
- 向后兼容至少 2 个大版本
- 废弃接口提前 30 天通知

---

## 八、调用示例 (前端)

```javascript
// utils/api.js
const BASE_URL = 'https://api.haohaoshuohua.com';

export async function interpret(text) {
  const response = await uni.request({
    url: `${BASE_URL}/api/interpret`,
    method: 'POST',
    header: { 'Content-Type': 'application/json' },
    data: { text }
  });
  
  if (response.data.code !== 0) {
    throw new Error(response.data.message);
  }
  
  return response.data.data;
}

// 使用示例
try {
  const result = await interpret('你都不记得我生日');
  console.log(result.surface);    // 表面意思
  console.log(result.emotion);    // 情绪
  console.log(result.need);       // 需求
  console.log(result.suggestion); // 建议
} catch (error) {
  console.error('解读失败:', error);
}
```

---

## 九、下一步

1. ✅ API 设计完成
2. → 项目初始化 (创建目录、配置环境)
3. → 后端开发 (实现 4 个 API)
4. → 前端开发 (实现 4 个页面)

---

**设计人：** 开发 1 号  
**审核状态：** 待审核
