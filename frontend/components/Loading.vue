<template>
  <view class="loading-overlay" :class="{ 'visible': visible, 'fullscreen': fullscreen }">
    <view class="loading-content">
      <!-- 样式 1: 旋转圆环 -->
      <view v-if="type === 'spinner'" class="spinner-wrapper">
        <view class="spinner"></view>
      </view>
      
      <!-- 样式 2: 心跳动画 -->
      <view v-else-if="type === 'heartbeat'" class="heartbeat-wrapper">
        <view class="heartbeat-icon">💕</view>
      </view>
      
      <!-- 样式 3: 点状加载 -->
      <view v-else-if="type === 'dots'" class="dots-wrapper">
        <view class="dot"></view>
        <view class="dot"></view>
        <view class="dot"></view>
      </view>
      
      <!-- 样式 4: 脉冲动画 -->
      <view v-else-if="type === 'pulse'" class="pulse-wrapper">
        <view class="pulse-ring"></view>
        <view class="pulse-icon">✨</view>
      </view>
      
      <!-- 加载文字 -->
      <view v-if="text" class="loading-text">{{ text }}</view>
      
      <!-- 副标题 -->
      <view v-if="subtext" class="loading-subtext">{{ subtext }}</view>
      
      <!-- 进度条 -->
      <view v-if="showProgress" class="progress-wrapper">
        <view class="progress-bar">
          <view class="progress-fill" :style="{ width: progress + '%' }"></view>
        </view>
        <text class="progress-text">{{ progress }}%</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Loading',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: 'spinner', // spinner | heartbeat | dots | pulse
      validator: (value) => ['spinner', 'heartbeat', 'dots', 'pulse'].includes(value)
    },
    text: {
      type: String,
      default: ''
    },
    subtext: {
      type: String,
      default: ''
    },
    fullscreen: {
      type: Boolean,
      default: true
    },
    showProgress: {
      type: Boolean,
      default: false
    },
    progress: {
      type: Number,
      default: 0
    }
  }
};
</script>

<style>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  backdrop-filter: blur(8rpx);
}

.loading-overlay.visible {
  opacity: 1;
  visibility: visible;
}

.loading-overlay.fullscreen {
  background: rgba(255, 245, 247, 0.95);
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx;
}

/* ========== 样式 1: 旋转圆环 ========== */
.spinner-wrapper {
  margin-bottom: 30rpx;
}

.spinner {
  width: 100rpx;
  height: 100rpx;
  border: 8rpx solid #FFE4E9;
  border-top-color: #FF8FA3;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ========== 样式 2: 心跳动画 ========== */
.heartbeat-wrapper {
  margin-bottom: 30rpx;
}

.heartbeat-icon {
  font-size: 120rpx;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% { 
    transform: scale(1); 
    opacity: 1;
  }
  15% { 
    transform: scale(1.15); 
    opacity: 0.9;
  }
  30% { 
    transform: scale(1); 
    opacity: 1;
  }
  45% { 
    transform: scale(1.15); 
    opacity: 0.9;
  }
}

/* ========== 样式 3: 点状加载 ========== */
.dots-wrapper {
  display: flex;
  gap: 16rpx;
  margin-bottom: 30rpx;
}

.dot {
  width: 24rpx;
  height: 24rpx;
  background: #FF8FA3;
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
}

.dot:nth-child(1) {
  animation-delay: 0s;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
}

.dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* ========== 样式 4: 脉冲动画 ========== */
.pulse-wrapper {
  position: relative;
  width: 120rpx;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 4rpx solid #FF8FA3;
  border-radius: 50%;
  animation: pulse 2s ease-out infinite;
}

.pulse-icon {
  font-size: 60rpx;
  z-index: 1;
}

@keyframes pulse {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

/* ========== 文字样式 ========== */
.loading-text {
  font-size: 30rpx;
  color: #2D3436;
  font-weight: 600;
  margin-bottom: 16rpx;
  text-align: center;
  letter-spacing: 2rpx;
}

.loading-subtext {
  font-size: 26rpx;
  color: #B2BEC3;
  text-align: center;
}

/* ========== 进度条 ========== */
.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-top: 30rpx;
  width: 100%;
  max-width: 400rpx;
}

.progress-bar {
  flex: 1;
  height: 12rpx;
  background: #FFE4E9;
  border-radius: 6rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FF8FA3, #FF6B8A);
  border-radius: 6rpx;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 26rpx;
  color: #FF8FA3;
  font-weight: 600;
  min-width: 80rpx;
  text-align: right;
}
</style>
