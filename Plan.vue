<template>
  <div class="page">
    <div class="top-bar">
      <button class="back-btn" @click="go('/evaluate')">返回</button>
      <h1 class="page-title">数据采集与监测</h1>
    </div>

    <div class="content-card">
      <div class="menu-item" @click="showDrone = !showDrone">
        <div class="menu-title">无人机多光谱任务</div>
        <div class="menu-subtitle">路径优化 / 覆盖率</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>当前任务：</span>
          <span>{{ droneTaskName }}</span>
        </div>
        <div class="row">
          <span>任务状态：</span>
          <span :class="droneStatusClass">{{ droneStatus }}</span>
        </div>
        <div class="row">
          <span>路径状态：</span>
          <span>已优化</span>
        </div>
        <div class="row">
          <span>地块覆盖率：</span>
          <span>96%</span>
        </div>
        <div class="row">
          <span>飞行高度：</span>
          <span>15m</span>
        </div>
        <div class="row">
          <span>预计时长：</span>
          <span>{{ droneRemainingTime }} 分钟</span>
        </div>
        <div class="btn-row">
          <button class="mini-btn" @click="startDroneTask">
            开始任务
          </button>
          <button class="mini-btn" @click="resetDroneTask">重新规划</button>
        </div>
      </div>

      <div class="menu-item" @click="showSound = !showSound">
        <div class="menu-title">声学实时频率</div>
        <div class="menu-subtitle">可滑动调节频率</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>当前频率：</span>
          <span>{{ freq }} Hz</span>
        </div>
        <div class="slider-row">
          <input type="range" min="1000" max="4000" step="100" v-model="freq">
        </div>
        <div class="btn-row">
          <button class="mini-btn" @click="playSound">播放</button>
          <button class="mini-btn" @click="stopSound">停止</button>
        </div>
      </div>

      <div class="menu-item" @click="showSensor = !showSensor">
        <div class="menu-title">温湿光土多传感器</div>
        <div class="menu-subtitle">实时数据同步上传</div>
      </div>
      <div class="panel">
        <div class="row">
          <span>环境温度：</span>
          <span>{{ sensorData.temp }} ℃</span>
        </div>
        <div class="row">
          <span>空气湿度：</span>
          <span>{{ sensorData.humidity }} %</span>
        </div>
        <div class="row">
          <span>光照强度：</span>
          <span>{{ sensorData.light }}</span>
        </div>
        <div class="row">
          <span>土壤湿度：</span>
          <span>{{ sensorData.soil }} %</span>
        </div>
        <div class="row">
          <span>上传状态：</span>
          <span class="status-text">{{ uploadStatus }}</span>
        </div>
        <button class="mini-btn full" @click="uploadSensor" :disabled="uploadStatus === '上传中...'">
          {{ uploadStatus === '上传中...' ? '上传中...' : '手动上传' }}
        </button>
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
import { ref, reactive } from 'vue'

const router = useRouter()
const go = (path) => router.push(path)

const showDrone = ref(true)
const showSound = ref(true)
const showSensor = ref(true)

const droneTaskName = ref('多光谱图像采集')
const droneStatus = ref('待执行')
const droneRemainingTime = ref(8)
let droneTimer = null

const droneStatusClass = () => {
  if (droneStatus.value === '执行中') return 'status-orange'
  if (droneStatus.value === '已完成') return 'status-green'
  return ''
}

function startDroneTask() {
  go('/drone')
}

function resetDroneTask() {
  clearInterval(droneTimer)
  droneStatus.value = '待执行'
  droneTaskName.value = '多光谱图像采集'
  droneRemainingTime.value = 8
}

const freq = ref(2000)

function playSound() {
  alert(`已开始播放频率：${freq.value}Hz`)
}
function stopSound() {
  alert('已停止播放')
}

const sensorData = reactive({
  temp: '23.5',
  humidity: '61',
  light: '良好',
  soil: '56'
})
const uploadStatus = ref('已同步')

function uploadSensor() {
  uploadStatus.value = '上传中...'
  
  setTimeout(() => {
    sensorData.temp = (22 + Math.random() * 3).toFixed(1)
    sensorData.humidity = Math.floor(55 + Math.random() * 10)
    sensorData.soil = Math.floor(50 + Math.random() * 15)
    
    uploadStatus.value = '上传成功'
    setTimeout(() => {
      uploadStatus.value = '已同步'
    }, 1500)
  }, 1200)
}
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
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 15px;
  line-height: 1.4;
}
.slider-row {
  padding: 10px 0;
}
input[type="range"] {
  width: 100%;
  height: 6px;
  accent-color: #1d9b67;
}
.btn-row {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
.mini-btn {
  flex: 1;
  background: #1d9b67;
  color: #fff;
  border: none;
  padding: 10px 0;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
}
.mini-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
.mini-btn.full {
  flex: none;
  width: 100%;
  margin-top: 10px;
}
.status-text {
  font-weight: 500;
}
.status-green {
  color: #1d9b67;
}
.status-orange {
  color: #ff9500;
}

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