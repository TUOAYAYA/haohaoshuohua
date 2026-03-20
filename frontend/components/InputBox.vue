<template>
  <view class="input-box-wrapper">
    <!-- 输入框 -->
    <view class="input-container" :class="{ 'focused': isFocused, 'has-error': hasError }">
      <textarea
        class="input-textarea"
        :value="value"
        :placeholder="placeholder"
        :maxlength="maxlength"
        :disabled="disabled"
        :auto-height="autoHeight"
        :fixed="fixed"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
      
      <!-- 清空按钮 -->
      <view 
        v-if="showClear && value && !disabled" 
        class="clear-btn" 
        @click="onClear"
      >
        <text class="clear-icon">✕</text>
      </view>
    </view>
    
    <!-- 输入提示 -->
    <view v-if="hint" class="input-hint" :class="{ 'hint-error': hasError }">
      <text class="hint-icon">{{ hasError ? '⚠️' : '💡' }}</text>
      <text class="hint-text">{{ hint }}</text>
    </view>
    
    <!-- 字数统计 -->
    <view v-if="showCount" class="char-count">
      <text class="count-current">{{ valueLength }}</text>
      <text class="count-separator">/</text>
      <text class="count-max">{{ maxlength }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'InputBox',
  props: {
    value: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '请输入内容...'
    },
    maxlength: {
      type: Number,
      default: 500
    },
    disabled: {
      type: Boolean,
      default: false
    },
    autoHeight: {
      type: Boolean,
      default: true
    },
    fixed: {
      type: Boolean,
      default: false
    },
    showClear: {
      type: Boolean,
      default: true
    },
    showCount: {
      type: Boolean,
      default: true
    },
    hint: {
      type: String,
      default: ''
    },
    hasError: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isFocused: false
    };
  },
  computed: {
    valueLength() {
      return this.value ? this.value.length : 0;
    }
  },
  methods: {
    onInput(e) {
      this.$emit('input', e.detail.value);
      this.$emit('change', e.detail.value);
    },
    onFocus(e) {
      this.isFocused = true;
      this.$emit('focus', e);
    },
    onBlur(e) {
      this.isFocused = false;
      this.$emit('blur', e);
    },
    onClear() {
      this.$emit('input', '');
      this.$emit('clear');
      // 触发轻微震动反馈
      uni.vibrateShort({ type: 'light' });
    }
  }
};
</script>

<style>
.input-box-wrapper {
  width: 100%;
  margin-bottom: 30rpx;
}

/* 输入容器 */
.input-container {
  position: relative;
  background: #FFFFFF;
  border: 2rpx solid #E9ECEF;
  border-radius: 16rpx;
  padding: 24rpx;
  transition: all 0.3s ease;
  overflow: hidden;
}

.input-container.focused {
  border-color: #FF8FA3;
  box-shadow: 0 4rpx 16rpx rgba(255, 143, 163, 0.15);
}

.input-container.has-error {
  border-color: #FF6B8A;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 138, 0.15);
}

/* 输入框 */
.input-textarea {
  width: 100%;
  min-height: 200rpx;
  font-size: 28rpx;
  line-height: 1.6;
  color: #2D3436;
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
}

.input-textarea::placeholder {
  color: #B2BEC3;
  font-size: 28rpx;
}

/* 清空按钮 */
.clear-btn {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  width: 48rpx;
  height: 48rpx;
  background: #F8F9FA;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.clear-btn:active {
  background: #FF8FA3;
  transform: scale(0.9);
}

.clear-btn:active .clear-icon {
  color: #FFFFFF;
}

.clear-icon {
  font-size: 24rpx;
  color: #B2BEC3;
  line-height: 1;
}

/* 输入提示 */
.input-hint {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
  padding-left: 8rpx;
}

.hint-icon {
  font-size: 24rpx;
  margin-right: 12rpx;
}

.hint-text {
  font-size: 24rpx;
  color: #B2BEC3;
  line-height: 1.4;
}

.hint-error .hint-text {
  color: #FF6B8A;
}

/* 字数统计 */
.char-count {
  text-align: right;
  margin-top: 12rpx;
  padding-right: 8rpx;
}

.count-current {
  font-size: 22rpx;
  color: #FF8FA3;
  font-weight: 600;
}

.count-separator {
  font-size: 22rpx;
  color: #D5D8DC;
  margin: 0 8rpx;
}

.count-max {
  font-size: 22rpx;
  color: #D5D8DC;
}
</style>
