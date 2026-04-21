<template>
  <div class="page">
    <div class="top-bar">
      <button class="back-btn" @click="go('/evaluate')">返回</button>
      <h1 class="page-title">系统管理与扩展</h1>
    </div>

    <div class="content-card">

      <!-- 1. 设备在线状态 -->
      <div class="menu-item" @click="showDevice = !showDevice">
        <div class="menu-title">设备在线状态</div>
        <div class="menu-subtitle">无人机、传感器、控制器状态</div>
      </div>
      <div class="panel" v-if="showDevice">
        <div class="row">
          <span>无人机：</span>
          <span class="status-online">在线</span>
        </div>
        <div class="row">
          <span>声学设备：</span>
          <span class="status-online">在线</span>
        </div>
        <div class="row">
          <span>温湿度传感器：</span>
          <span class="status-online">在线</span>
        </div>
        <div class="row">
          <span>灌溉控制器：</span>
          <span class="status-offline">离线</span>
        </div>
      </div>

      <!-- 2. 接口状态同步 -->
      <div class="menu-item" @click="syncApiStatus">
        <div class="menu-title">接口状态同步</div>
        <div class="menu-subtitle">点击刷新后端接口状态</div>
      </div>
      <div class="panel" v-if="showApi">
        <div class="row">
          <span>数据采集接口：</span>
          <span>正常</span>
        </div>
        <div class="row">
          <span>诊断分析接口：</span>
          <span>正常</span>
        </div>
        <div class="row">
          <span>设备控制接口：</span>
          <span>正常</span>
        </div>
        <div class="row">
          <span>同步时间：</span>
          <span>{{ syncTime }}</span>
        </div>
      </div>

      <!-- 3. 运行日志监控 -->
      <div class="menu-item" @click="showLog = !showLog">
        <div class="menu-title">运行日志监控</div>
        <div class="menu-subtitle">系统最近运行记录</div>
      </div>
      <div class="panel" v-if="showLog">
        <div class="log-item" v-for="(item, index) in logList" :key="index">
          {{ item }}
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
import { ref } from 'vue'
const router = useRouter()
const go = (path) => router.push(path)

const showDevice = ref(false)
const showApi = ref(false)
const showLog = ref(false)
const syncTime = ref('')

const logList = ref([
  '04-06 14:20  无人机任务启动成功',
  '04-06 14:25  多光谱数据上传完成',
  '04-06 14:30  声学频率调整为 2000Hz',
  '04-06 14:35  传感器数据同步成功',
  '04-06 14:40  系统诊断完成，无重大风险'
])

function syncApiStatus() {
  const now = new Date()
  syncTime.value = now.toLocaleString()
  showApi.value = true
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
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 15px;
}
.status-online {
  color: #1d9b67;
  font-weight: 500;
}
.status-offline {
  color: #ff6b6b;
  font-weight: 500;
}
.log-item {
  font-size: 14px;
  color: #333;
  padding: 6px 0;
  border-bottom: 1px solid #f0f0f0;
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