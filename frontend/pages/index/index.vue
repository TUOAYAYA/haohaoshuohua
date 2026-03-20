<template>
  <view class="container">
    <!-- 顶部区域 -->
    <view class="header">
      <view class="logo-wrapper">
        <view class="logo-icon">💕</view>
        <view class="title-section">
          <text class="title">好好说话</text>
          <text class="slogan">让爱更懂你</text>
        </view>
      </view>
      <view class="header-decoration"></view>
    </view>
    
    <!-- 功能卡片区 -->
    <view class="functions-section">
      <view class="section-title">功能精选</view>
      
      <view class="grid">
        <!-- 卡片 1: 解读 TA 的话 -->
        <view class="card card-interpret" @click="navigateTo('/pages/interpret/index')">
          <view class="card-background"></view>
          <view class="card-content">
            <view class="icon-wrapper icon-interpret">
              <text class="card-icon">💬</text>
            </view>
            <text class="card-title">解读 TA 的话</text>
            <text class="card-desc">听懂言外之意</text>
            <view class="card-arrow">→</view>
          </view>
        </view>
        
        <!-- 卡片 2: 优化我的话 -->
        <view class="card card-optimize" @click="navigateTo('/pages/optimize/index')">
          <view class="card-background"></view>
          <view class="card-content">
            <view class="icon-wrapper icon-optimize">
              <text class="card-icon">✨</text>
            </view>
            <text class="card-title">优化我的话</text>
            <text class="card-desc">说得更动听</text>
            <view class="card-arrow">→</view>
          </view>
        </view>
        
        <!-- 卡片 3: 吵架急救包 -->
        <view class="card card-rescue" @click="navigateTo('/pages/rescue/index')">
          <view class="card-background"></view>
          <view class="card-content">
            <view class="icon-wrapper icon-rescue">
              <text class="card-icon">🚑</text>
            </view>
            <text class="card-title">吵架急救包</text>
            <text class="card-desc">快速降温</text>
            <view class="card-arrow">→</view>
          </view>
        </view>
        
        <!-- 卡片 4: 沟通日记 -->
        <view class="card card-analyze" @click="navigateTo('/pages/analyze/index')">
          <view class="card-background"></view>
          <view class="card-content">
            <view class="icon-wrapper icon-analyze">
              <text class="card-icon">📊</text>
            </view>
            <text class="card-title">沟通日记</text>
            <text class="card-desc">分析关系健康度</text>
            <view class="card-arrow">→</view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 底部区域 -->
    <view class="footer">
      <view class="footer-decoration"></view>
      <text class="footer-text">💡 AI 辅助 · 真诚沟通</text>
      <text class="footer-copyright">© 2026 好好说话</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      // 卡片配置
      cardConfig: {
        interpret: { color: '#FF8FA3', light: '#FFF0F3' },
        optimize: { color: '#FFB6C1', light: '#FFF5F7' },
        rescue: { color: '#FF6B8A', light: '#FFE8EC' },
        analyze: { color: '#FFA07A', light: '#FFF2EE' }
      }
    };
  },
  methods: {
    navigateTo(url) {
      // 添加点击反馈
      uni.vibrateShort({ type: 'light' });
      uni.navigateTo({ url });
    }
  }
};
</script>

<style>
/* 容器 - 渐变背景 */
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F7 0%, #FFE4E9 100%);
  padding: 0;
  position: relative;
  overflow: hidden;
}

/* ========== 顶部区域 ========== */
.header {
  padding: 60rpx 40rpx 40rpx;
  text-align: center;
  position: relative;
}

.logo-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20rpx;
}

.logo-icon {
  font-size: 80rpx;
  margin-bottom: 16rpx;
  animation: heartbeat 2s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  font-size: 52rpx;
  font-weight: bold;
  color: #2D3436;
  letter-spacing: 4rpx;
  text-shadow: 2rpx 2rpx 4rpx rgba(255, 107, 138, 0.2);
}

.slogan {
  font-size: 28rpx;
  color: #B2BEC3;
  margin-top: 12rpx;
  letter-spacing: 2rpx;
}

.header-decoration {
  width: 120rpx;
  height: 6rpx;
  background: linear-gradient(90deg, transparent, #FFB6C1, transparent);
  margin: 20rpx auto 0;
  border-radius: 3rpx;
}

/* ========== 功能区 ========== */
.functions-section {
  padding: 0 40rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #636E72;
  margin-bottom: 30rpx;
  text-align: left;
  position: relative;
  padding-left: 20rpx;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8rpx;
  height: 28rpx;
  background: linear-gradient(180deg, #FF8FA3, #FFB6C1);
  border-radius: 4rpx;
}

/* ========== 网格布局 ========== */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24rpx;
  margin-bottom: 60rpx;
}

/* ========== 卡片样式 ========== */
.card {
  position: relative;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 40rpx 24rpx;
  text-align: center;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(255, 107, 138, 0.12);
  transition: all 0.3s ease;
  border: 2rpx solid rgba(255, 255, 255, 0.8);
}

.card:active {
  transform: scale(0.96);
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.2);
}

.card-background {
  position: absolute;
  top: -60rpx;
  right: -60rpx;
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, rgba(255, 143, 163, 0.1), transparent);
  border-radius: 50%;
  z-index: 0;
}

.card-content {
  position: relative;
  z-index: 1;
}

/* 图标包装器 */
.icon-wrapper {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20rpx;
  position: relative;
}

.icon-interpret {
  background: linear-gradient(135deg, #FFF0F3, #FFE4E9);
}

.icon-optimize {
  background: linear-gradient(135deg, #FFF5F7, #FFECE9);
}

.icon-rescue {
  background: linear-gradient(135deg, #FFE8EC, #FFD9E0);
}

.icon-analyze {
  background: linear-gradient(135deg, #FFF2EE, #FFE8E0);
}

.card-icon {
  font-size: 48rpx;
  line-height: 1;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #2D3436;
  display: block;
  margin-bottom: 12rpx;
  letter-spacing: 1rpx;
}

.card-desc {
  font-size: 24rpx;
  color: #B2BEC3;
  display: block;
}

.card-arrow {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  font-size: 28rpx;
  color: #FFB6C1;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:active .card-arrow {
  opacity: 1;
}

/* ========== 底部区域 ========== */
.footer {
  text-align: center;
  padding: 40rpx;
  position: relative;
}

.footer-decoration {
  width: 80rpx;
  height: 4rpx;
  background: linear-gradient(90deg, transparent, #FFD9E0, transparent);
  margin: 0 auto 20rpx;
  border-radius: 2rpx;
}

.footer-text {
  font-size: 26rpx;
  color: #B2BEC3;
  display: block;
  margin-bottom: 12rpx;
}

.footer-copyright {
  font-size: 22rpx;
  color: #D5D8DC;
  display: block;
}

/* ========== 响应式优化 ========== */
@media (min-width: 750px) {
  .grid {
    gap: 32rpx;
  }
  
  .card {
    padding: 48rpx 32rpx;
  }
}

/* ========== 动画效果 ========== */
.card {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.card:nth-child(1) { animation-delay: 0.1s; }
.card:nth-child(2) { animation-delay: 0.2s; }
.card:nth-child(3) { animation-delay: 0.3s; }
.card:nth-child(4) { animation-delay: 0.4s; }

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
</style>
