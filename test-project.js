/**
 * 项目结构测试脚本
 */

const fs = require('fs')
const path = require('path')

// 检查目录结构
const expectedDirs = [
  'frontend',
  'frontend/pages',
  'frontend/pages/index',
  'frontend/pages/interpret',
  'frontend/pages/optimize',
  'frontend/pages/rescue',
  'frontend/pages/analyze',
  'frontend/pages/profile',
  'frontend/components',
  'frontend/utils',
  'frontend/static',
  'backend',
  'backend/routes',
  'backend/services',
  'backend/prompts',
  'prompts',
  'docs'
]

// 检查文件
const expectedFiles = [
  'frontend/pages.json',
  'frontend/manifest.json',
  'frontend/main.js',
  'frontend/App.vue',
  'frontend/pages/index/index.vue',
  'frontend/pages/interpret/interpret.vue',
  'frontend/pages/optimize/optimize.vue',
  'frontend/pages/rescue/rescue.vue',
  'frontend/pages/analyze/analyze.vue',
  'frontend/pages/profile/profile.vue',
  'frontend/utils/api.js',
  'frontend/utils/storage.js',
  'backend/package.json',
  'backend/index.js',
  'backend/routes/interpret.js',
  'backend/routes/optimize.js',
  'backend/routes/rescue.js',
  'backend/routes/analyze.js',
  'backend/services/aiService.js',
  'backend/prompts/index.js',
  'prompts/提示词终版.md',
  'docs/技术方案.md',
  'docs/架构设计.md',
  'docs/api-design.md'
]

console.log('🔍 检查项目结构...')

let allPassed = true

// 检查目录
expectedDirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir)
  if (fs.existsSync(fullPath)) {
    console.log(`✅ 目录存在: ${dir}`)
  } else {
    console.log(`❌ 目录缺失: ${dir}`)
    allPassed = false
  }
})

// 检查文件
expectedFiles.forEach(file => {
  const fullPath = path.join(__dirname, file)
  if (fs.existsSync(fullPath)) {
    console.log(`✅ 文件存在: ${file}`)
  } else {
    console.log(`❌ 文件缺失: ${file}`)
    allPassed = false
  }
})

if (allPassed) {
  console.log('\n🎉 项目结构检查通过！')
  console.log('🚀 现在可以开始开发了！')
} else {
  console.log('\n⚠️  项目结构有缺失，请检查上面的错误信息')
  process.exit(1)
}
