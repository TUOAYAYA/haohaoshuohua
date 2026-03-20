<template>
  <view class="container">
    <!-- 输入区 -->
    <view class="input-section">
      <text class="label">记录你们的沟通</text>
      <textarea 
        class="input-box" 
        v-model="inputText" 
        placeholder="记录这段时间的沟通情况，比如：&#10;周一：他说工作好累&#10;周二：我问他要不要一起看电影，他说没空&#10;周三：我们因为小事吵了一架..."
        maxlength="2000"
      />
      <text class="char-count">{{ inputText.length }} / 2000</text>
      <button class="submit-btn" @click="handleSubmit" :disabled="isLoading">
        {{ isLoading ? '分析中...' : '开始分析' }}
      </button>
    </view>

    <!-- 结果区 -->
    <view class="result-section" v-if="result">
      <!-- 健康度评分 -->
      <view class="score-card">
        <text class="score-label">关系健康度</text>
        <view class="score-display">
          <text class="score-number">{{ result.score }}</text>
          <text class="score-total">/10</text>
        </view>
        <view class="score-bar">
          <view class="score-fill" :style="{ width: (result.score * 10) + '%' }"></view>
        </view>
      </view>

      <!-- 关键词 -->
      <view class="result-card">
        <view class="card-header">
          <text class="card-icon">🔍</text>
          <text class="card-title">本周关键词</text>
        </view>
        <view class="keywords">
          <text class="keyword" v-for="(word, index) in result.keywords" :key="index">{{ word }}</text>
        </view>
      </view>

      <!-- 需要注意 -->
      <view class="result-card warning" v-if="result.warnings && result.warnings.length > 0">
        <view class="card-header">
          <text class="card-icon">⚠️</text>
          <text class="card-title">需要注意</text>
        </view>
        <view class="list-items">
          <view class="list-item" v-for="(item, index) in result.warnings" :key="index">
            <text class="list-dot">•</text>
            <text class="list-text">{{ item }}</text>
          </view>
        </view>
      </view>

      <!-- 做得好的 -->
      <view class="result-card highlight" v-if="result.highlights && result.highlights.length > 0">
        <view class="card-header">
          <text class="card-icon">✨</text>
          <text class="card-title">做得好的</text>
        </view>
        <view class="list-items">
          <view class="list-item" v-for="(item, index) in result.highlights" :key="index">
            <text class="list-dot">✓</text>
            <text class="list-text">{{ item }}</text>
          </view>
        </view>
      </view>

      <!-- 小建议 -->
      <view class="result-card suggestion" v-if="result.suggestions && result.suggestions.length > 0">
        <view class="card-header">
          <text class="card-icon">💡</text>
          <text class="card-title">小建议</text>
        </view>
        <view class="list-items">
          <view class="list-item" v-for="(item, index) in result.suggestions" :key="index">
            <text class="list-dot">›</text>
            <text class="list-text">{{ item }}</text>
          </view>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn" @click="handleCopy">复制</button>
        <button class="action-btn" @click="handleFavorite">收藏</button>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="!result && !isLoading">
      <text class="empty-icon">📊</text>
      <text class="empty-text">记录沟通情况，我来帮你分析</text>
      <text class="empty-sub">可以记录一天、一周或一个月的沟通</text>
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

      if (this.inputText.length < 20) {
        uni.showToast({ title: '请多说一点哦', icon: 'none' })
        return
      }

      this.isLoading = true
      try {
        const data = await callAPI('analyze', this.inputText)
        this.result = data
        
        saveHistory({
          type: 'analyze',
          input: this.inputText,
          output: data,
          timestamp: Date.now()
        })
        
        uni.showToast({ title: '分析完成', icon: 'success' })
      } catch (error) {
        console.error('分析失败:', error)
        uni.showToast({ title: error.message || '分析失败，请稍后再试', icon: 'none' })
      } finally {
        this.isLoading = false
      }
    },

    handleCopy() {
      let text = `关系健康度：${this.result.score}/10\n\n关键词：${this.result.keywords.join('、')}\n\n`
      
      if (this.result.warnings && this.result.warnings.length > 0) {
        text += '需要注意：\n' + this.result.warnings.map(w => '- ' + w).join('\n') + '\n\n'
      }
      
      if (this.result.highlights && this.result.highlights.length > 0) {
        text += '做得好的：\n' + this.result.highlights.map(h => '- ' + h).join('\n') + '\n\n'
      }
      
      if (this.result.suggestions && this.result.suggestions.length > 0) {
        text += '小建议：\n' + this.result.suggestions.map(s => '- ' + s).join('\n')
      }
      
      uni.setClipboardData({
        data: text,
        success: () => uni.showToast({ title: '已复制', icon: 'success' })
      })
    },

    handleFavorite() {
      addToFavorites({
        type: 'analyze',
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
  min-height: 400rpx;
  background-color: #FFFFFF;
  border: 2rpx solid #E9ECEF;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.char-count {
  display: block;
  text-align: right;
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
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

.score-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  text-align: center;
}

.score-label {
  font-size: 28rpx;
  color: #666666;
  display: block;
  margin-bottom: 16rpx;
}

.score-display {
  display: flex;
  justify-content: center;
  align-items: baseline;
  margin-bottom: 20rpx;
}

.score-number {
  font-size: 80rpx;
  font-weight: bold;
  color: #FF6B6B;
  line-height: 1;
}

.score-total {
  font-size: 32rpx;
  color: #999999;
  margin-left: 8rpx;
}

.score-bar {
  width: 100%;
  height: 16rpx;
  background-color: #F1F3F5;
  border-radius: 8rpx;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  background: linear-gradient(90deg, #FF6B6B, #FFA07A);
  border-radius: 8rpx;
  transition: width 0.5s ease;
}

.result-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.result-card.warning {
  border-left: 6rpx solid #FFD43B;
  background-color: #FFFBF0;
}

.result-card.highlight {
  border-left: 6rpx solid #51CF66;
  background-color: #F3F9F4;
}

.result-card.suggestion {
  border-left: 6rpx solid #4C9EEB;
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

.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.keyword {
  background-color: #FFF5F5;
  color: #FF6B6B;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  font-size: 26rpx;
}

.list-items {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.list-item {
  display: flex;
  align-items: flex-start;
}

.list-dot {
  margin-right: 12rpx;
  font-size: 28rpx;
  line-height: 1.6;
}

.list-item .list-dot {
  color: #FF6B6B;
}

.highlight .list-item .list-dot {
  color: #51CF66;
}

.suggestion .list-item .list-dot {
  color: #4C9EEB;
}

.list-text {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
  line-height: 1.6;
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
