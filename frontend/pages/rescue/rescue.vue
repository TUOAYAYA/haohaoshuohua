<template>
  <view class="container">
    <!-- 输入区 -->
    <view class="input-section">
      <text class="label">发生什么争吵了？</text>
      <textarea 
        class="input-box" 
        v-model="inputText" 
        placeholder="简单描述一下争吵的情况，比如：'我们因为做家务的事吵起来了，他说我懒得要命'"
        maxlength="1000"
      />
      <button class="submit-btn" @click="handleSubmit" :disabled="isLoading">
        {{ isLoading ? '急救中...' : '获取急救方案' }}
      </button>
    </view>

    <!-- 结果区 -->
    <view class="result-section" v-if="result">
      <!-- 降温话术 -->
      <view class="result-card emergency">
        <view class="card-header">
          <text class="card-icon">🧯</text>
          <text class="card-title">降温话术</text>
        </view>
        <text class="card-text">{{ result.coolDown }}</text>
        <text class="card-tip">立刻能用，优先安抚情绪</text>
      </view>

      <!-- 核心矛盾 -->
      <view class="result-card analysis">
        <view class="card-header">
          <text class="card-icon">💡</text>
          <text class="card-title">核心矛盾</text>
        </view>
        <text class="card-text">{{ result.conflict }}</text>
      </view>

      <!-- 下一步行动 -->
      <view class="result-card action">
        <view class="card-header">
          <text class="card-icon">👣</text>
          <text class="card-title">下一步</text>
        </view>
        <text class="card-text">{{ result.action }}</text>
        <text class="card-tip">简单可执行的小行动</text>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn" @click="handleCopy">复制</button>
        <button class="action-btn" @click="handleFavorite">收藏</button>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="!result && !isLoading">
      <text class="empty-icon">🧯</text>
      <text class="empty-text">描述争吵情况，我来帮你灭火</text>
      <text class="empty-sub">别担心，吵架很正常，关键是怎么处理</text>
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
        const data = await callAPI('rescue', this.inputText)
        this.result = data
        
        saveHistory({
          type: 'rescue',
          input: this.inputText,
          output: data,
          timestamp: Date.now()
        })
        
        uni.showToast({ title: '急救方案已生成', icon: 'success' })
      } catch (error) {
        console.error('急救失败:', error)
        uni.showToast({ title: error.message || '急救失败，请稍后再试', icon: 'none' })
      } finally {
        this.isLoading = false
      }
    },

    handleCopy() {
      const text = `降温话术：${this.result.coolDown}\n\n核心矛盾：${this.result.conflict}\n\n下一步：${this.result.action}`
      uni.setClipboardData({
        data: text,
        success: () => uni.showToast({ title: '已复制', icon: 'success' })
      })
    },

    handleFavorite() {
      addToFavorites({
        type: 'rescue',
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
  min-height: 240rpx;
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

.result-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.result-card.emergency {
  border: 2rpx solid #FF6B6B;
  background-color: #FFF5F5;
}

.result-card.analysis {
  border-left: 6rpx solid #4C9EEB;
}

.result-card.action {
  border-left: 6rpx solid #51CF66;
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.card-icon {
  font-size: 36rpx;
  margin-right: 12rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333333;
}

.card-text {
  font-size: 32rpx;
  color: #333333;
  line-height: 1.6;
  display: block;
  margin-bottom: 12rpx;
}

.card-tip {
  font-size: 24rpx;
  color: #999999;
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
  display: block;
  margin-bottom: 10rpx;
}

.empty-sub {
  font-size: 24rpx;
  color: #CCCCCC;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
