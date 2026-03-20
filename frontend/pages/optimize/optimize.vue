<template>
  <view class="container">
    <!-- 输入区 -->
    <view class="input-section">
      <text class="label">你想说什么？</text>
      <textarea 
        class="input-box" 
        v-model="inputText" 
        placeholder="比如：'你总是打游戏不理我'"
        maxlength="500"
      />
      <button class="submit-btn" @click="handleSubmit" :disabled="isLoading">
        {{ isLoading ? '优化中...' : '开始优化' }}
      </button>
    </view>

    <!-- 结果区 -->
    <view class="result-section" v-if="result">
      <!-- 温和版 -->
      <view class="version-card gentle">
        <view class="version-header">
          <text class="version-icon">😊</text>
          <text class="version-title">温和版</text>
          <text class="version-tag">适合日常</text>
        </view>
        <text class="version-text">{{ result.gentle }}</text>
      </view>

      <!-- 认真版 -->
      <view class="version-card serious">
        <view class="version-header">
          <text class="version-icon">🤔</text>
          <text class="version-title">认真版</text>
          <text class="version-tag">适合严肃谈话</text>
        </view>
        <text class="version-text">{{ result.serious }}</text>
      </view>

      <!-- 撒娇版 -->
      <view class="version-card cute">
        <view class="version-header">
          <text class="version-icon">😘</text>
          <text class="version-title">撒娇版</text>
          <text class="version-tag">适合亲密时刻</text>
        </view>
        <text class="version-text">{{ result.cute }}</text>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn" @click="handleCopy">复制</button>
        <button class="action-btn" @click="handleFavorite">收藏</button>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="!result && !isLoading">
      <text class="empty-icon">✨</text>
      <text class="empty-text">输入你的话，我来帮你优化</text>
    </view>
  </view>
</template>

<script>
import { callAPI } from '@/utils/api.js'
import { saveHistory, addToFavorites } from '@/utils/storage.js'

export default {
  data() {
    return {
      inputText: '',
      result: null,
      isLoading: false
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.inputText.trim()) {
        uni.showToast({ title: '请输入内容', icon: 'none' })
        return
      }

      this.isLoading = true
      try {
        const data = await callAPI('optimize', this.inputText)
        this.result = data
        
        saveHistory({
          type: 'optimize',
          input: this.inputText,
          output: data,
          timestamp: Date.now()
        })
        
        uni.showToast({ title: '优化完成', icon: 'success' })
      } catch (error) {
        console.error('优化失败:', error)
        uni.showToast({ title: error.message || '优化失败，请稍后再试', icon: 'none' })
      } finally {
        this.isLoading = false
      }
    },

    handleCopy() {
      const text = `温和版：${this.result.gentle}\n\n认真版：${this.result.serious}\n\n撒娇版：${this.result.cute}`
      uni.setClipboardData({
        data: text,
        success: () => uni.showToast({ title: '已复制', icon: 'success' })
      })
    },

    handleFavorite() {
      addToFavorites({
        type: 'optimize',
        input: this.inputText,
        output: this.result,
        timestamp: Date.now()
      })
      uni.showToast({ title: '已收藏', icon: 'success' })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 30rpx;
  min-height: 100vh;
  background-color: #F8F9FA;
}

.input-section {
  margin-bottom: 30rpx;
}

.label {
  font-size: 28rpx;
  color: #333333;
  font-weight: 600;
  margin-bottom: 16rpx;
  display: block;
}

.input-box {
  width: 100%;
  min-height: 200rpx;
  background-color: #FFFFFF;
  border: 2rpx solid #E9ECEF;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.submit-btn {
  width: 100%;
  background-color: #FF6B6B;
  color: #FFFFFF;
  border: none;
  border-radius: 12rpx;
  padding: 24rpx;
  font-size: 32rpx;
  font-weight: 600;
  margin-top: 20rpx;
}

.submit-btn:active {
  background-color: #E55A5A;
}

.submit-btn[disabled] {
  background-color: #FFB3B3;
}

.result-section {
  animation: fadeIn 0.3s ease;
}

.version-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  border-left: 6rpx solid;
}

.version-card.gentle {
  border-left-color: #51CF66;
}

.version-card.serious {
  border-left-color: #4C9EEB;
}

.version-card.cute {
  border-left-color: #FFA07A;
}

.version-header {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.version-icon {
  font-size: 36rpx;
  margin-right: 12rpx;
}

.version-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333333;
  margin-right: 16rpx;
}

.version-tag {
  font-size: 22rpx;
  color: #999999;
  background-color: #F1F3F5;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

.version-text {
  font-size: 30rpx;
  color: #333333;
  line-height: 1.6;
  display: block;
}

.action-buttons {
  display: flex;
  gap: 20rpx;
  margin-top: 20rpx;
}

.action-btn {
  flex: 1;
  background-color: #FFFFFF;
  color: #FF6B6B;
  border: 2rpx solid #FF6B6B;
  border-radius: 12rpx;
  padding: 16rpx;
  font-size: 28rpx;
}

.action-btn:active {
  background-color: #FFF5F5;
}

.empty-state {
  text-align: center;
  padding-top: 200rpx;
}

.empty-icon {
  font-size: 100rpx;
  display: block;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
