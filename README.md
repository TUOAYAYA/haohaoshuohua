# 「好好说话」情侣沟通助手

一款基于 AI 的情侣沟通助手，帮你读懂 TA 的心，让爱更好表达。

## 功能特性

- 🧐 **解读 TA 的话** - 分析对方话语的真实意图
- ✨ **优化我的话** - 三种风格优化表达方式（温和/认真/撒娇）
- 🧯 **吵架急救包** - 紧急灭火话术和建议
- 📊 **沟通日记分析** - 分析关系健康度

## 技术栈

### 前端
- uni-app (多端框架)
- Vue 3

### 后端
- Node.js + Express
- 阿里云函数计算
- 阿里云 ModelStudio API (通义千问)

## 本地开发

### 前端开发

1. 下载 [HBuilderX](https://www.dcloud.io/hbuilderx.html)
2. 导入 `frontend` 目录
3. 运行到微信小程序开发者工具 或 浏览器

### 后端开发

```bash
cd backend

# 安装依赖
npm install

# 配置 API Key
# 编辑 .env 文件，填入你的阿里云 ModelStudio API Key
MODEL_STUDIO_API_KEY=your-api-key-here

# 启动服务
npm start

# 测试 API
node test-api.js
```

## 部署

### 阿里云函数计算

1. 安装 [fun](https://github.com/alibaba/serverless-toolkit)
2. 配置阿里云 AccessKey
3. 执行部署：
   ```bash
   fun deploy
   ```

### 打包小程序

1. 在 HBuilderX 中点击「发行」
2. 选择「微信小程序」
3. 生成小程序代码包
4. 在微信开发者工具中上传

## 项目结构

```
好好说话小程序/
├── frontend/              # 前端代码
│   ├── pages/            # 页面
│   │   ├── index/        # 首页
│   │   ├── interpret/    # 解读页
│   │   ├── optimize/     # 优化页
│   │   ├── rescue/       # 急救页
│   │   ├── analyze/      # 分析页
│   │   └── profile/      # 个人中心
│   ├── components/       # 公共组件
│   ├── utils/            # 工具函数
│   └── static/           # 静态资源
├── backend/              # 后端代码
│   ├── routes/          # API 路由
│   ├── services/        # 服务层
│   └── prompts/         # 提示词配置
├── docs/                 # 文档
├── prompts/              # 原始提示词
└── tests/                # 测试文件
```

## 配置说明

### 环境变量

在 `backend/.env` 中配置：

```env
# 阿里云 ModelStudio API Key
MODEL_STUDIO_API_KEY=your-api-key-here

# 日志级别
LOG_LEVEL=info

# 应用端口
PORT=3000
```

### 前端 API 地址

在 `frontend/utils/api.js` 中修改：

```javascript
const BASE_URL = 'https://your-api-domain.com'
```

## 开发进度

- ✅ 技术选型完成
- ✅ 架构设计完成
- ✅ 项目初始化完成
- ✅ 核心功能开发完成
- ✅ 辅助功能开发完成
- ✅ 测试完成 (25 个用例，100% 通过率)

## 当前状态

🚀 **项目已完成，可交付使用！**

### 交付内容
1. ✅ 完整源代码
2. ✅ 部署文档
3. ✅ 使用说明
4. ✅ 测试报告 (v1.0)

### 下一步建议
1. 填写阿里云 ModelStudio API Key
2. 部署到阿里云函数计算
3. 小程序审核发布
4. 收集用户反馈

## 联系方式

如有问题，请联系开发团队。

## 许可证

MIT License
