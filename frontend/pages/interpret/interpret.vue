<template>
  <view class="container">
    <!-- 顶部导航 -->
    <view class="page-header">
      <view class="header-icon icon-interpret">💬</view>
      <text class="page-title">解读 TA 的话</text>
      <text class="page-subtitle">听懂言外之意</text>
    </view>
    
    <!-- 输入区 -->
    <view class="input-section">
      <text class="section-label">TA 说了什么？</text>
      
      <!-- 使用 InputBox 组件 -->
      <InputBox
        v-model="inputText"
        placeholder="比如：'你都不记得我生日'、'随便你吧'..."
        maxlength="500"
        hint="输入 TA 的原话，我来帮你解读真实含义"
        :show-count="true"
        @clear="onClear"
      />
      
      <!-- 提交按钮 -->
      <button class="submit-btn" @click="handleSubmit" :disabled="isLoading || !inputText.trim()">
        <text class="btn-text">{{ isLoading ? '解读中...' : '开始解读' }}</text>
        <text class="btn-icon" v-if="!isLoading">✨</text>
      </button>
    </view>
    
    <!-- 结果区 - 使用 ResultCard 组件 -->
    <view class="result-section" v-if="result && !isLoading">
      <ResultCard
        :title="resultTitle"
        :content="formattedResult"
        :is-favorited.sync="isFavorited"
        :show-success-tip="showSuccessTip"
        @favorite="onFavorite"
        @copy="onCopy"
        @share="onShare"
      />
      
      <!-- 详细解读 -->
      <view class="detail-cards">
        <view class="detail-card">
          <view class="detail-header">
            <text class="detail-icon">📖</text>
            <text class="detail-title">表面意思</text>
          </view>
          <text class="detail-text">{{ result.surface }}</text>
        </view>
        
        <view class="detail-card">
          <view class="detail-header">
            <text class="detail-icon">💭</text>
            <text class="detail-title">真实情绪</text>
          </view>
          <text class="detail-text">{{ result.emotion }}</text>
        </view>
        
        <view class="detail-card">
          <view class="detail-header">
            <text class="detail-icon">💡</text>
            <text class="detail-title">潜在需求</text>
          </view>
          <text class="detail-text">{{ result.need }}</text>
        </view>
        
        <view class="detail-card highlight">
          <view class="detail-header">
            <text class="detail-icon">💬</text>
            <text class="detail-title">可以这样回</text>
          </view>
          <text class="detail-text">{{ result.suggestion }}</text>
        </view>
      </view>
    </view>
    
    <!-- 加载状态 - 使用 Loading 组件 -->
    <Loading
      :visible="isLoading"
      type="heartbeat"
      text="正在解读 TA 的心思"
      subtext="AI 分析中，请稍候..."
    />
    
    <!-- 空状态 -->
    <view class="empty-state" v-if="!result && !isLoading">
      <view class="empty-illustration">
        <text class="empty-icon">🧐</text>
      </view>
      <text class="empty-title">还没有输入内容</text>
      <text class="empty-desc">输入 TA 说的话，我来帮你解读<br/>话语背后的真实含义</text>
    </view>
  </view>
</template>

<script>
import InputBox from '@/components/InputBox.vue';
import ResultCard from '@/components/ResultCard.vue';
import Loading from '@/components/Loading.vue';
import { callAPI } from '@/utils/api.js';
import { saveHistory, addToFavorites } from '@/utils/storage.js';

export default {
  components: {
    InputBox,
    ResultCard,
    Loading
  },
  data() {
    return {
      inputText: '',
      result: null,
      isLoading: false,
      isFavorited: false,
      showSuccessTip: false,
      resultTitle: '解读结果'
    };
  },
  computed: {
    formattedResult() {
      if (!this.result) return '';
      return `💬 建议回复：${this.result.suggestion}`;
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.inputText.trim()) {
        uni.showToast({ title: '请输入内容', icon: 'none' });
        return;
      }

      this.isLoading = true;
      this.result = null;
      
      try {
        const data = await callAPI('interpret', this.inputText);
        this.result = data;
        
        // 保存历史
        saveHistory({
          type: 'interpret',
          input: this.inputText,
          output: data,
          timestamp: Date.now()
        });
        
        uni.showToast({ title: '解读完成', icon: 'success' });
      } catch (error) {
        console.error('解读失败:', error);
        uni.showToast({ 
          title: error.message || '解读失败，请稍后再试', 
          icon: 'none' 
        });
      } finally {
        this.isLoading = false;
      }
    },

    onClear() {
      this.result = null;
      this.isFavorited = false;
    },

    onFavorite(isFavorited) {
      if (isFavorited) {
        addToFavorites({
          type: 'interpret',
          input: this.inputText,
          output: this.result,
          timestamp: Date.now()
        });
        uni.showToast({ title: '已收藏', icon: 'success' });
      }
    },

    onCopy() {
      this.showSuccessTip = true;
      setTimeout(() => {
        this.showSuccessTip = false;
      }, 2000);
    },

    onShare() {
      uni.showShareMenu({
        withShareTicket: true,
        showShareItems: ['wechatFriends', 'wechatMoment']
      });
    }
  }
};
</script>

<style>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F7 0%, #FFE4E9 100%);
  padding: 0;
}

/* ========== 页面头部 ========== */
.page-header {
  padding: 60rpx 40rpx 40rpx;
  text-align: center;
  background: linear-gradient(180deg, rgba(255, 143, 163, 0.1), transparent);
}

.header-icon {
  font-size: 80rpx;
  margin-bottom: 16rpx;
  display: block;
}

.icon-interpret {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10rpx); }
}

.page-title {
  font-size: 44rpx;
  font-weight: bold;
  color: #2D3436;
  display: block;
  margin-bottom: 12rpx;
}

.page-subtitle {
  font-size: 28rpx;
  color: #B2BEC3;
  display: block;
}

/* ========== 输入区 ========== */
.input-section {
  padding: 40rpx;
}

.section-label {
  font-size: 30rpx;
  font-weight: 600;
  color: #2D3436;
  display: block;
  margin-bottom: 20rpx;
  padding-left: 8rpx;
  border-left: 6rpx solid #FF8FA3;
}

.submit-btn {
  width: 100%;
  background: linear-gradient(135deg, #FF8FA3, #FF6B8A);
  border: none;
  border-radius: 50rpx;
  padding: 28rpx;
  margin-top: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 107, 138, 0.3);
}

.submit-btn:active {
  transform: scale(0.98);
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.2);
}

.submit-btn[disabled] {
  background: #FFD9E0;
  box-shadow: none;
}

.btn-text {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.btn-icon {
  font-size: 32rpx;
}

/* ========== 结果区 ========== */
.result-section {
  padding: 0 40rpx 60rpx;
  animation: fadeInUp 0.6s ease-out;
}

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

/* ========== 详细卡片 ========== */
.detail-cards {
  margin-top: 30rpx;
}

.detail-card {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.08);
  border: 2rpx solid rgba(255, 255, 255, 0.8);
}

.detail-card.highlight {
  background: linear-gradient(135deg, #FFF5F7, #FFE4E9);
  border-left: 6rpx solid #FF8FA3;
}

.detail-header {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.detail-icon {
  font-size: 32rpx;
  margin-right: 12rpx;
}

.detail-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #636E72;
}

.detail-text {
  font-size: 30rpx;
  line-height: 1.8;
  color: #2D3436;
  display: block;
}

/* ========== 空状态 ========== */
.empty-state {
  padding: 120rpx 40rpx;
  text-align: center;
}

.empty-illustration {
  margin-bottom: 40rpx;
}

.empty-icon {
  font-size: 120rpx;
  display: block;
  opacity: 0.5;
}

.empty-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2D3436;
  display: block;
  margin-bottom: 16rpx;
}

.empty-desc {
  font-size: 28rpx;
  color: #B2BEC3;
  line-height: 1.6;
  display: block;
}
</style>
