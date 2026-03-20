<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/* 全局样式 */
page {
  background-color: #F8F9FA;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* 主色调 - 暖色系 */
:root {
  --primary-color: #FF6B6B;
  --primary-light: #FF8E8E;
  --primary-dark: #E55A5A;
  --secondary-color: #FFA07A;
  --background-color: #F8F9FA;
  --text-color: #333333;
  --text-light: #666666;
  --text-muted: #999999;
  --border-color: #E9ECEF;
  --success-color: #51CF66;
  --warning-color: #FFD43B;
  --error-color: #FF6B6B;
}

/* 通用类 */
.container {
  padding: 20rpx;
}

.card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.btn-primary {
  background-color: #FF6B6B;
  color: #FFFFFF;
  border: none;
  border-radius: 8rpx;
  padding: 20rpx 40rpx;
  font-size: 32rpx;
  font-weight: 500;
}

.btn-primary:active {
  background-color: #E55A5A;
}

.input-box {
  background-color: #FFFFFF;
  border: 2rpx solid #E9ECEF;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  min-height: 200rpx;
}

.input-box:focus {
  border-color: #FF6B6B;
}

.text-primary {
  color: #FF6B6B;
}

.text-center {
  text-align: center;
}

.mt-20 {
  margin-top: 20rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}
</style>
