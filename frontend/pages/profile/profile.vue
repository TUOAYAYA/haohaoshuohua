<template>
  <view class="container">
    <!-- 用户信息 -->
    <view class="user-header">
      <view class="avatar">👤</view>
      <view class="user-info">
        <text class="nickname">好好说话用户</text>
        <text class="desc">让爱更好表达 ❤️</text>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-list">
      <view class="menu-item" @click="goToHistory">
        <view class="menu-icon">📜</view>
        <view class="menu-content">
          <text class="menu-title">历史记录</text>
          <text class="menu-desc">查看历史查询</text>
        </view>
        <view class="menu-arrow">›</view>
      </view>

      <view class="menu-item" @click="goToFavorites">
        <view class="menu-icon">⭐</view>
        <view class="menu-content">
          <text class="menu-title">我的收藏</text>
          <text class="menu-desc">收藏的优质回答</text>
        </view>
        <view class="menu-arrow">›</view>
      </view>

      <view class="menu-item" @click="clearCache">
        <view class="menu-icon">🗑️</view>
        <view class="menu-content">
          <text class="menu-title">清除缓存</text>
          <text class="menu-desc">清理本地数据</text>
        </view>
        <view class="menu-arrow">›</view>
      </view>

      <view class="menu-item" @click="showAbout">
        <view class="menu-icon">ℹ️</view>
        <view class="menu-content">
          <text class="menu-title">关于我们</text>
          <text class="menu-desc">版本 1.0.0</text>
        </view>
        <view class="menu-arrow">›</view>
      </view>
    </view>

    <!-- 底部 -->
    <view class="footer">
      <text class="footer-text">好好说话 · 让爱更简单</text>
      <text class="footer-copyright">© 2026 All Rights Reserved</text>
    </view>
  </view>
</template>

<script>
import { getHistory, getFavorites, clearAllStorage } from '@/utils/storage.js'

export default {
  data() {
    return {
      version: '1.0.0'
    }
  },
  methods: {
    goToHistory() {
      const history = getHistory()
      if (history.length === 0) {
        uni.showToast({ title: '暂无历史记录', icon: 'none' })
        return
      }
      
      // 跳转到历史记录页 (简化版：直接显示数量)
      uni.showModal({
        title: '历史记录',
        content: `共有 ${history.length} 条历史记录`,
        showCancel: false
      })
    },

    goToFavorites() {
      const favorites = getFavorites()
      if (favorites.length === 0) {
        uni.showToast({ title: '暂无收藏', icon: 'none' })
        return
      }
      
      uni.showModal({
        title: '我的收藏',
        content: `共有 ${favorites.length} 条收藏`,
        showCancel: false
      })
    },

    clearCache() {
      uni.showModal({
        title: '清除缓存',
        content: '确定要清除所有本地数据吗？',
        success: (res) => {
          if (res.confirm) {
            clearAllStorage()
            uni.showToast({ title: '已清除', icon: 'success' })
          }
        }
      })
    },

    showAbout() {
      uni.showModal({
        title: '关于我们',
        content: '好好说话 v1.0.0\n\n一款情侣沟通助手，帮你读懂 TA 的心，让爱更好表达。\n\n功能：\n• 解读 TA 的话\n• 优化我的话\n• 吵架急救包\n• 沟通日记分析',
        showCancel: false
      })
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #F8F9FA;
}

.user-header {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #FF6B6B, #FFA07A);
  padding: 60rpx 30rpx 40rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  background-color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60rpx;
  margin-right: 24rpx;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.nickname {
  font-size: 36rpx;
  font-weight: bold;
  color: #FFFFFF;
}

.desc {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.menu-list {
  margin-top: -20rpx;
  padding: 0 30rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  padding: 30rpx;
  margin-bottom: 20rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.menu-item:active {
  background-color: #F8F9FA;
}

.menu-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.menu-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.menu-title {
  font-size: 30rpx;
  color: #333333;
  font-weight: 500;
}

.menu-desc {
  font-size: 24rpx;
  color: #999999;
  margin-top: 6rpx;
}

.menu-arrow {
  font-size: 40rpx;
  color: #CCCCCC;
}

.footer {
  text-align: center;
  padding: 60rpx 30rpx;
  margin-top: 40rpx;
}

.footer-text {
  font-size: 26rpx;
  color: #999999;
  display: block;
  margin-bottom: 10rpx;
}

.footer-copyright {
  font-size: 22rpx;
  color: #CCCCCC;
  display: block;
}
</style>
