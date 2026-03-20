/**
 * 本地存储封装
 * 使用 uni-app 的 storage API
 */

const STORAGE_KEYS = {
  HISTORY: 'haohaoshuohua_history',
  FAVORITES: 'haohaoshuohua_favorites',
  SETTINGS: 'haohaoshuohua_settings'
}

/**
 * 保存历史记录
 * @param {Object} item - 记录项
 */
export function saveHistory(item) {
  try {
    const history = getHistory()
    history.unshift(item)
    
    // 限制历史记录数量 (最多 100 条)
    if (history.length > 100) {
      history.pop()
    }
    
    uni.setStorageSync(STORAGE_KEYS.HISTORY, history)
  } catch (error) {
    console.error('保存历史失败:', error)
  }
}

/**
 * 获取历史记录
 * @returns {Array} 历史记录列表
 */
export function getHistory() {
  try {
    const history = uni.getStorageSync(STORAGE_KEYS.HISTORY)
    return history || []
  } catch (error) {
    console.error('获取历史失败:', error)
    return []
  }
}

/**
 * 删除历史记录
 * @param {number} index - 记录索引
 */
export function deleteHistory(index) {
  try {
    const history = getHistory()
    if (index >= 0 && index < history.length) {
      history.splice(index, 1)
      uni.setStorageSync(STORAGE_KEYS.HISTORY, history)
    }
  } catch (error) {
    console.error('删除历史失败:', error)
  }
}

/**
 * 清空历史记录
 */
export function clearHistory() {
  try {
    uni.removeStorageSync(STORAGE_KEYS.HISTORY)
  } catch (error) {
    console.error('清空历史失败:', error)
  }
}

/**
 * 添加到收藏
 * @param {Object} item - 收藏项
 */
export function addToFavorites(item) {
  try {
    const favorites = getFavorites()
    
    // 检查是否已存在
    const exists = favorites.some(f => 
      f.type === item.type && 
      f.input === item.input && 
      f.timestamp === item.timestamp
    )
    
    if (!exists) {
      favorites.unshift(item)
      
      // 限制收藏数量 (最多 50 条)
      if (favorites.length > 50) {
        favorites.pop()
      }
      
      uni.setStorageSync(STORAGE_KEYS.FAVORITES, favorites)
    }
  } catch (error) {
    console.error('添加收藏失败:', error)
  }
}

/**
 * 获取收藏列表
 * @returns {Array} 收藏列表
 */
export function getFavorites() {
  try {
    const favorites = uni.getStorageSync(STORAGE_KEYS.FAVORITES)
    return favorites || []
  } catch (error) {
    console.error('获取收藏失败:', error)
    return []
  }
}

/**
 * 取消收藏
 * @param {number} index - 收藏索引
 */
export function removeFromFavorites(index) {
  try {
    const favorites = getFavorites()
    if (index >= 0 && index < favorites.length) {
      favorites.splice(index, 1)
      uni.setStorageSync(STORAGE_KEYS.FAVORITES, favorites)
    }
  } catch (error) {
    console.error('取消收藏失败:', error)
  }
}

/**
 * 检查是否已收藏
 * @param {Object} item - 收藏项
 * @returns {boolean} 是否已收藏
 */
export function isFavorite(item) {
  try {
    const favorites = getFavorites()
    return favorites.some(f => 
      f.type === item.type && 
      f.input === item.input
    )
  } catch (error) {
    return false
  }
}

/**
 * 获取设置
 * @returns {Object} 设置对象
 */
export function getSettings() {
  try {
    const settings = uni.getStorageSync(STORAGE_KEYS.SETTINGS)
    return settings || {
      theme: 'warm',
      fontSize: 'medium'
    }
  } catch (error) {
    console.error('获取设置失败:', error)
    return {}
  }
}

/**
 * 保存设置
 * @param {Object} settings - 设置对象
 */
export function saveSettings(settings) {
  try {
    const currentSettings = getSettings()
    uni.setStorageSync(STORAGE_KEYS.SETTINGS, { ...currentSettings, ...settings })
  } catch (error) {
    console.error('保存设置失败:', error)
  }
}

/**
 * 清除所有本地数据
 */
export function clearAllStorage() {
  try {
    uni.removeStorageSync(STORAGE_KEYS.HISTORY)
    uni.removeStorageSync(STORAGE_KEYS.FAVORITES)
    uni.removeStorageSync(STORAGE_KEYS.SETTINGS)
  } catch (error) {
    console.error('清除数据失败:', error)
  }
}

export default {
  saveHistory,
  getHistory,
  deleteHistory,
  clearHistory,
  addToFavorites,
  getFavorites,
  removeFromFavorites,
  isFavorite,
  getSettings,
  saveSettings,
  clearAllStorage
}
