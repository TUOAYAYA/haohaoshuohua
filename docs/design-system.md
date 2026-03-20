# 🎨 好好说话 - 设计系统规范

> 情侣沟通小程序 UI 设计规范 | v1.0 | 2026-03-19

---

## 📋 目录

1. [配色方案](#配色方案)
2. [字体规范](#字体规范)
3. [组件规范](#组件规范)
4. [间距规范](#间距规范)
5. [动效规范](#动效规范)
6. [图标规范](#图标规范)

---

## 🎨 配色方案

### 主色调（Primary）

| 名称 | 色值 | 用途 |
|------|------|------|
| 樱花粉 | `#FF8FA3` | 品牌主色、主要按钮 |
| 浅粉红 | `#FFB6C1` | 辅助装饰、渐变 |
| 柔和粉 | `#FFC0CB` | 背景点缀 |

### 辅助色（Secondary）

| 名称 | 色值 | 用途 |
|------|------|------|
| 热情粉 | `#FF6B8A` | CTA 按钮、强调 |
| 温暖黄 | `#FFD93D` | 收藏、高亮 |
| 清新绿 | `#6BCB77` | 成功状态 |
| 天空蓝 | `#4D96FF` | 链接、信息 |

### 中性色（Neutral）

| 名称 | 色值 | 用途 |
|------|------|------|
| 深炭黑 | `#2D3436` | 主标题 |
| 中灰色 | `#636E72` | 正文 |
| 浅灰色 | `#B2BEC3` | 次要文字 |
| 纯白 | `#FFFFFF` | 卡片背景 |
| 淡粉白 | `#FFF5F7` | 页面背景 |

### 渐变色

```css
/* 页面背景渐变 */
background: linear-gradient(180deg, #FFF5F7 0%, #FFE4E9 100%);

/* 按钮渐变 */
background: linear-gradient(135deg, #FF8FA3 0%, #FF6B8A 100%);

/* 卡片背景渐变 */
background: linear-gradient(135deg, #FFFFFF 0%, #FFF5F7 100%);
```

---

## 📝 字体规范

### 字体家族

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
             'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;
```

### 字号体系

| 名称 | 字号 | 行高 | 用途 |
|------|------|------|------|
| 超大标题 | 52rpx | 1.4 | 页面主标题 |
| 大标题 | 40rpx | 1.4 | 模块标题 |
| 标题 | 32rpx | 1.5 | 卡片标题 |
| 小标题 | 30rpx | 1.5 | 次级标题 |
| 正文大 | 30rpx | 1.6 | 重要正文 |
| 正文 | 28rpx | 1.6 | 常规正文 |
| 小字 | 26rpx | 1.5 | 辅助说明 |
| 微字 | 24rpx | 1.5 | 注释、版权 |
| 极小字 | 22rpx | 1.4 | 字数统计 |

### 字重

| 名称 | 值 | 用途 |
|------|-----|------|
| 常规 | 400 | 正文 |
| 中等 | 500 | 强调文字 |
| 粗体 | 600 | 标题 |
| 特粗 | 700 | 主标题 |

### 字间距

```css
/* 常规 */
letter-spacing: 0;

/* 标题 */
letter-spacing: 1rpx;

/* 大标题 */
letter-spacing: 2rpx;

/* 品牌名 */
letter-spacing: 4rpx;
```

---

## 🧩 组件规范

### 卡片（Card）

```css
.card {
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 40rpx 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 107, 138, 0.12);
  border: 2rpx solid rgba(255, 255, 255, 0.8);
}
```

**变体：**
- 默认卡片：白色背景 + 粉色阴影
- 功能卡片：带图标 + 箭头指示
- 结果卡片：带操作栏（复制/收藏/分享）

### 按钮（Button）

```css
/* 主按钮 */
.btn-primary {
  background: linear-gradient(135deg, #FF8FA3, #FF6B8A);
  color: #FFFFFF;
  border-radius: 50rpx;
  padding: 24rpx 60rpx;
  font-size: 30rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.3);
}

/* 次按钮 */
.btn-secondary {
  background: #FFFFFF;
  color: #FF8FA3;
  border: 2rpx solid #FF8FA3;
  border-radius: 50rpx;
  padding: 22rpx 58rpx;
  font-size: 30rpx;
  font-weight: 600;
}

/* 小按钮 */
.btn-small {
  border-radius: 30rpx;
  padding: 16rpx 32rpx;
  font-size: 26rpx;
}
```

### 输入框（Input）

```css
.input-box {
  background: #FFFFFF;
  border: 2rpx solid #E9ECEF;
  border-radius: 16rpx;
  padding: 24rpx;
  font-size: 28rpx;
  min-height: 200rpx;
}

.input-box:focus {
  border-color: #FF8FA3;
  box-shadow: 0 4rpx 16rpx rgba(255, 143, 163, 0.15);
}

.input-box.error {
  border-color: #FF6B8A;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.15);
}
```

### 加载组件（Loading）

**样式类型：**
1. `spinner` - 旋转圆环（默认）
2. `heartbeat` - 心跳动画（情感场景）
3. `dots` - 点状跳动（轻量场景）
4. `pulse` - 脉冲动画（魔法场景）

---

## 📐 间距规范

### 基础单位

基础间距单位：`8rpx`

### 间距等级

| 等级 | 值 | 用途 |
|------|-----|------|
| xs | 8rpx | 元素内间距 |
| sm | 16rpx | 小组件间距 |
| md | 24rpx | 常规间距 |
| lg | 32rpx | 模块间距 |
| xl | 40rpx | 大模块间距 |
| 2xl | 60rpx | 页面级间距 |
| 3xl | 80rpx | 超大间距 |

### 常用间距组合

```css
/* 卡片内边距 */
padding: 40rpx 24rpx;

/* 网格间距 */
gap: 24rpx;

/* 段落间距 */
margin-bottom: 30rpx;

/* 按钮组间距 */
gap: 20rpx;

/* 图标与文字间距 */
margin-right: 12rpx;
```

### 页面边距

```css
/* 移动端标准边距 */
padding: 0 40rpx;

/* 紧凑布局 */
padding: 0 24rpx;

/* 宽松布局 */
padding: 0 60rpx;
```

---

## ✨ 动效规范

### 过渡时间

| 类型 | 时长 | 缓动 | 用途 |
|------|------|------|------|
| 快速 | 0.2s | ease | 按钮反馈、图标变化 |
| 常规 | 0.3s | ease | 卡片悬停、颜色过渡 |
| 慢速 | 0.6s | ease-out | 页面入场、大型动画 |

### 缓动函数

```css
/* 标准缓动 */
transition: all 0.3s ease;

/* 入场缓动 */
transition: all 0.6s ease-out;

/* 弹性缓动 */
transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 常用动画

#### 1. 心跳动画（Heartbeat）
```css
@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
animation: heartbeat 2s ease-in-out infinite;
```

#### 2. 淡入上浮（FadeInUp）
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
animation: fadeInUp 0.6s ease-out forwards;
```

#### 3. 旋转动画（Spin）
```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
animation: spin 1s linear infinite;
```

#### 4. 脉冲动画（Pulse）
```css
@keyframes pulse {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}
animation: pulse 2s ease-out infinite;
```

### 交互动效

| 交互 | 效果 | 时长 |
|------|------|------|
| 按钮点击 | scale(0.95) | 0.2s |
| 卡片点击 | scale(0.96) + 阴影加深 | 0.2s |
| 收藏切换 | 颜色渐变 + 轻微弹跳 | 0.3s |
| 页面切换 | 淡入上浮 | 0.6s |

---

## 🎯 图标规范

### 尺寸体系

| 类型 | 尺寸 | 用途 |
|------|------|------|
| 超大图标 | 120rpx | Logo、情感表达 |
| 大图标 | 96rpx | 功能卡片图标 |
| 中图标 | 64rpx | 操作按钮图标 |
| 小图标 | 48rpx | 列表项图标 |
| 微图标 | 32rpx | 内联图标 |

### 图标风格

- **风格**：扁平化 + 微渐变
- **圆角**：统一使用圆角设计
- **描边**：2-3rpx，颜色与主色调一致
- **填充**：使用渐变色增加层次

### 功能图标

| 功能 | 图标 | 颜色 |
|------|------|------|
| 解读 TA 的话 | 💬 对话气泡 | #FF8FA3 |
| 优化我的话 | ✨ 魔法棒 | #FFB6C1 |
| 吵架急救包 | 🚑 急救箱 | #FF6B8A |
| 沟通日记 | 📊 图表 | #FFA07A |

### 状态图标

| 状态 | 图标 | 颜色 |
|------|------|------|
| 成功 | ✅ | #6BCB77 |
| 错误 | ⚠️ | #FF6B8A |
| 警告 | 💡 | #FFD93D |
| 信息 | ℹ️ | #4D96FF |

---

## 📱 响应式规范

### 断点

```css
/* 移动端（默认） */
< 750px

/* 平板/大屏 */
@media (min-width: 750px) {
  /* 增大间距和字体 */
}
```

### 适配原则

1. **移动优先**：默认移动端样式
2. **弹性布局**：使用 flex/grid 布局
3. **相对单位**：优先使用 rpx
4. **图片适配**：使用响应式图片

---

## 🎭 无障碍规范

### 对比度要求

- **正常文字**：至少 4.5:1（WCAG AA）
- **大文字**：至少 3:1
- **UI 组件**：至少 3:1

### 可访问性

- 所有交互元素需有明确的 focus 状态
- 图标需配合文字说明
- 表单需有清晰的 label 和错误提示
- 加载状态需有文字说明

---

## 📚 使用示例

### 页面模板

```vue
<template>
  <view class="page-container">
    <view class="page-header">
      <text class="page-title">页面标题</text>
    </view>
    
    <view class="page-content">
      <view class="card">
        <!-- 卡片内容 -->
      </view>
    </view>
  </view>
</template>

<style>
.page-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F7 0%, #FFE4E9 100%);
  padding: 0 40rpx;
}
</style>
```

### 按钮组合

```vue
<view class="btn-group">
  <button class="btn btn-primary">主要操作</button>
  <button class="btn btn-secondary">次要操作</button>
</view>
```

---

*最后更新：2026-03-19*  
*维护：设计小秘*  
*版本：v1.0*
