<template>
  <view class="result-card" :class="{ 'is-loading': loading, 'is-error': isError }">
    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <view class="loading-spinner"></view>
      <text class="loading-text">{{ loadingText }}</text>
    </view>
    
    <!-- 错误状态 -->
    <view v-else-if="isError" class="error-state">
      <view class="error-icon">⚠️</view>
      <text class="error-text">{{ errorMessage }}</text>
      <view class="retry-btn" @click="onRetry">
        <text class="retry-text">重新尝试</text>
      </view>
    </view>
    
    <!-- 内容区域 -->
    <view v-else class="content-wrapper">
      <!-- 结果标题 -->
      <view v-if="title" class="result-header">
        <text class="result-title">{{ title }}</text>
      </view>
      
      <!-- 结果内容 -->
      <view class="result-content">
        <text class="result-text">{{ content }}</text>
      </view>
      
      <!-- 操作按钮 -->
      <view class="action-bar">
        <!-- 复制按钮 -->
        <view class="action-btn" @click="onCopy">
          <view class="action-icon-wrapper">
            <text class="action-icon">📋</text>
          </view>
          <text class="action-text">复制</text>
        </view>
        
        <!-- 收藏按钮 -->
        <view class="action-btn" @click="onFavorite">
          <view class="action-icon-wrapper" :class="{ 'is-favorited': isFavorited }">
            <text class="action-icon">{{ isFavorited ? '❤️' : '🤍' }}</text>
          </view>
          <text class="action-text">{{ isFavorited ? '已收藏' : '收藏' }}</text>
        </view>
        
        <!-- 分享按钮 -->
        <view class="action-btn" @click="onShare">
          <view class="action-icon-wrapper">
            <text class="action-icon">📤</text>
          </view>
          <text class="action-text">分享</text>
        </view>
      </view>
      
      <!-- 成功提示 -->
      <view v-if="showSuccessTip" class="success-tip">
        <text class="success-icon">✅</text>
        <text class="success-text">{{ successTipText }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ResultCard',
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    loadingText: {
      type: String,
      default: '正在生成中...'
    },
    isError: {
      type: Boolean,
      default: false
    },
    errorMessage: {
      type: String,
      default: '生成失败，请重试'
    },
    title: {
      type: String,
      default: ''
    },
    content: {
      type: String,
      default: ''
    },
    isFavorited: {
      type: Boolean,
      default: false
    },
    showSuccessTip: {
      type: Boolean,
      default: false
    },
    successTipText: {
      type: String,
      default: '已复制到剪贴板'
    }
  },
  methods: {
    onCopy() {
      uni.setClipboardData({
        data: this.content,
        success: () => {
          this.$emit('copy');
          // 显示成功提示
          uni.showToast({
            title: '已复制',
            icon: 'success',
            duration: 2000
          });
        }
      });
    },
    onFavorite() {
      this.$emit('update:isFavorited', !this.isFavorited);
      this.$emit('favorite', !this.isFavorited);
      uni.vibrateShort({ type: 'light' });
    },
    onShare() {
      this.$emit('share');
      uni.showShareMenu({
        withShareTicket: true
      });
    },
    onRetry() {
      this.$emit('retry');
    }
  }
};
</script>

<style>
.result-card {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 107, 138, 0.12);
  border: 2rpx solid rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
}

.result-card.is-loading {
  background: linear-gradient(135deg, #FFF5F7, #FFE4E9);
}

.result-card.is-error {
  border-color: #FF6B8A;
  background: #FFF5F5;
}

/* ========== 加载状态 ========== */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0;
}

.loading-spinner {
  width: 80rpx;
  height: 80rpx;
  border: 6rpx solid #FFE4E9;
  border-top-color: #FF8FA3;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 30rpx;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-text {
  font-size: 28rpx;
  color: #636E72;
  text-align: center;
}

/* ========== 错误状态 ========== */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0;
}

.error-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.error-text {
  font-size: 28rpx;
  color: #FF6B8A;
  margin-bottom: 30rpx;
  text-align: center;
}

.retry-btn {
  background: linear-gradient(135deg, #FF8FA3, #FF6B8A);
  padding: 20rpx 60rpx;
  border-radius: 50rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.3);
}

.retry-text {
  font-size: 28rpx;
  color: #FFFFFF;
  font-weight: 600;
}

/* ========== 内容区域 ========== */
.content-wrapper {
  width: 100%;
}

.result-header {
  margin-bottom: 24rpx;
  padding-bottom: 24rpx;
  border-bottom: 2rpx solid #FFF5F7;
}

.result-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2D3436;
  display: block;
}

.result-content {
  background: #FFF5F7;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.result-text {
  font-size: 28rpx;
  line-height: 1.8;
  color: #636E72;
  display: block;
  white-space: pre-wrap;
  word-wrap: break-word;
}

/* ========== 操作栏 ========== */
.action-bar {
  display: flex;
  justify-content: space-around;
  padding-top: 20rpx;
  border-top: 2rpx solid #FFF5F7;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 24rpx;
  border-radius: 16rpx;
  transition: all 0.2s ease;
}

.action-btn:active {
  background: #FFF5F7;
  transform: scale(0.95);
}

.action-icon-wrapper {
  width: 64rpx;
  height: 64rpx;
  background: #FFF5F7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
  transition: all 0.2s ease;
}

.action-icon-wrapper.is-favorited {
  background: linear-gradient(135deg, #FFE4E9, #FFD9E0);
}

.action-icon {
  font-size: 32rpx;
  line-height: 1;
}

.action-text {
  font-size: 24rpx;
  color: #B2BEC3;
}

.action-btn:active .action-text {
  color: #FF8FA3;
}

/* ========== 成功提示 ========== */
.success-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #E8F8F0;
  border-radius: 12rpx;
  padding: 16rpx 24rpx;
  margin-top: 20rpx;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.success-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.success-text {
  font-size: 26rpx;
  color: #6BCB77;
  font-weight: 500;
}
</style>
