<template>
  <div class="page">
    <div class="top-bar">
      <button class="back-btn" @click="go('/evaluate')">返回</button>
      <h1 class="page-title">可视化展示</h1>
    </div>

    <div class="content-card">

      <!-- 1. 热力图刷新 -->
      <div class="menu-item" @click="refreshHeatMap">
        <div class="menu-title">热力图刷新</div>
        <div class="menu-subtitle">地块长势·异常区域分布</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>更新时间：</span>
          <span>{{ heatTime }}</span>
        </div>
        <div class="row">
          <span>健康区域：</span>
          <span class="green">72%</span>
        </div>
        <div class="row">
          <span>异常区域：</span>
          <span class="orange">28%</span>
        </div>
        <div class="row">
          <span>最高风险点：</span>
          <span class="red">试验田西南角</span>
        </div>

        <!-- 模拟地块热力地图 -->
        <div class="field-map-container">
          <div class="field-map">
            <div class="heat-overlay"></div>
            <div class="field-grid"></div>
            <div class="risk-point"></div>
          </div>
          <div class="map-legend">
            <span><i class="leg green"></i>健康</span>
            <span><i class="leg orange"></i>异常</span>
            <span><i class="leg red"></i>高风险</span>
          </div>
        </div>
      </div>

      <!-- 2. 声波频率柱状展示 + 动态曲线 -->
      <div class="menu-item" @click="showSoundBar = !showSoundBar">
        <div class="menu-title">声波频率柱状展示</div>
        <div class="menu-subtitle">声学监测实时数据</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>当前频率：</span>
          <span class="green">{{ freq }} Hz</span>
        </div>
        <div class="slider-row">
          <input type="range" min="1000" max="4000" step="100" v-model="freq">
        </div>
        <div class="row">
          <span>1500Hz：</span>
          <span class="green">正常</span>
        </div>
        <div class="row">
          <span>2000Hz：</span>
          <span class="green">正常</span>
        </div>
        <div class="row">
          <span>2500Hz：</span>
          <span class="orange">偏高</span>
        </div>
        <div class="row">
          <span>3000Hz：</span>
          <span class="green">正常</span>
        </div>

        <div class="wave-box">
          <svg viewBox="0 0 340 80" class="wave-svg">
            <path :d="wavePath" stroke="#1d9b67" stroke-width="2.5" fill="none" stroke-linecap="round"></path>
          </svg>
        </div>
      </div>

      <!-- 3. 环境趋势指标查看 -->
      <div class="menu-item" @click="showEnvTrend = !showEnvTrend">
        <div class="menu-title">环境趋势指标查看</div>
        <div class="menu-subtitle">温湿度·光照·土壤数据</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>温度趋势：</span>
          <span>22℃ → 24℃ → 23℃</span>
        </div>
        <div class="row">
          <span>湿度趋势：</span>
          <span>62% → 60% → 58%</span>
        </div>
        <div class="row">
          <span>光照趋势：</span>
          <span>稳定</span>
        </div>
        <div class="row">
          <span>土壤湿度：</span>
          <span class="green">良好</span>
        </div>
      </div>

    </div>

    <nav class="bottom-nav">
      <div class="nav-item" :class="{ active: $route.path === '/home' }" @click="go('/home')">
        <span class="nav-text">首页</span>
      </div>
      <div class="nav-item" :class="{ active: $route.path === '/evaluate' }" @click="go('/evaluate')">
        <span class="nav-text">功能中心</span>
      </div>
      <div class="nav-item" :class="{ active: $route.path === '/diagnose' }" @click="go('/diagnose')">
        <span class="nav-text">历史数据</span>
      </div>
      <div class="nav-item" :class="{ active: $route.path === '/drone' }" @click="go('/drone')">
        <span class="nav-text">无人机管理</span>
      </div>
      <div class="nav-item" :class="{ active: $route.path === '/user-center' }" @click="go('/user-center')">
        <span class="nav-text">个人中心</span>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, computed } from 'vue'
const router = useRouter()
const go = (path) => router.push(path)

// 热力图
const heatTime = ref('2026-04-06 16:45:00')

function refreshHeatMap() {
  const now = new Date()
  heatTime.value = now.toLocaleString()
}

// 动态声波
const showSoundBar = ref(true)
const freq = ref(2000)

const wavePath = computed(() => {
  const f = freq.value / 350
  let d = 'M0 40'
  for (let x = 0; x <= 340; x += 6) {
    const y = 40 + Math.sin(x * f) * 28
    d += ` L${x} ${y}`
  }
  return d
})

// 环境
const showEnvTrend = ref(true)
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.page {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f7fbf9 0%, #eef8f4 100%);
  padding-top: env(safe-area-inset-top);
  padding-bottom: 70px;
}
.top-bar {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  gap: 16px;
}
.back-btn {
  background: #1d9b67;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;
}
.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #1d9b67;
}
.content-card {
  padding: 20px;
}
.menu-item {
  background: #fff;
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 12px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,55,33,.06);
}
.menu-title {
  font-size: 17px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}
.menu-subtitle {
  font-size: 13px;
  color: #888;
}
.panel {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 15px;
}

/* 滑块 */
.slider-row {
  padding: 10px 0;
}
input[type="range"] {
  width: 100%;
  accent-color: #1d9b67;
}

/* 地块热力地图 */
.field-map-container {
  margin-top: 12px;
  width: 100%;
}
.field-map {
  position: relative;
  width: 100%;
  height: 140px;
  background: #e8f5e9;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #c1e7c5;
}
.heat-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 80% 70%,
    #ff3b30 0%,
    #ff9500 35%,
    #00b578 80%,
    transparent 100%
  );
  opacity: 0.4;
}
.field-grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(#c1e7c5 1px, transparent 1px),
    linear-gradient(90deg, #c1e7c5 1px, transparent 1px);
  background-size: 40px 40px;
  opacity: 0.5;
}
.risk-point {
  position: absolute;
  right: 20%;
  bottom: 20%;
  width: 12px;
  height: 12px;
  background: #ff3b30;
  border-radius: 50%;
  box-shadow: 0 0 10px #ff3b30;
  animation: pulse 1.5s infinite;
}
@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: 0.7; }
  100% { transform: scale(1); opacity: 1; }
}
.map-legend {
  display: flex;
  gap: 12px;
  margin-top: 6px;
  font-size: 12px;
  color: #666;
}
.map-legend span {
  display: flex;
  align-items: center;
  gap: 4px;
}
.leg {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
}
.leg.green { background: #00b578; }
.leg.orange { background: #ff9500; }
.leg.red { background: #ff3b30; }

/* 动态声波 */
.wave-box {
  width: 100%;
  height: 80px;
  margin-top: 12px;
}
.wave-svg {
  width: 100%;
  height: 100%;
}

.green { color: #00b578; font-weight: 500; }
.orange { color: #ff9500; font-weight: 500; }
.red { color: #ff3b30; font-weight: 500; }

.bottom-nav {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 56px;
  background: #fff;
  display: flex;
  align-items: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 99;
  padding: 0 4px;
}
.nav-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 0;
  cursor: pointer;
  border-radius: 12px;
  transition: all 0.2s;
  margin: 0 4px;
}
.nav-item.active {
  background: #1d9b67;
}
.nav-item.active .nav-text {
  color: #fff;
}
.nav-text {
  font-size: 13px;
  color: #1d9b67;
  font-weight: 500;
}
</style>