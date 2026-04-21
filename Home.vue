<template>
  <div class="page">
    <header class="app-header">
      <div class="status-bar">
        {{ currentTime }} · 实时巡检在线
      </div>
      <h1 class="app-title">青音慧瞳 智慧作物监测平台</h1>
      <p class="app-subtitle">无人机采集 / 多模态分析 / Agent建议 / 自动复检</p >
      <div class="header-tabs">
        <div class="tab-item">声纹治疗在线</div>
        <div class="tab-item">多模态回传正常</div>
        <div class="tab-item">Agent待决策</div>
      </div>
    </header>

    <main class="main-content">
      <div class="info-card">
        <div class="info-item">
          <div class="label">当前风险等级</div>
          <div class="value warn">中度异常</div>
        </div>
        <div class="info-item">
          <div class="label">当前巡检进度</div>
          <div class="value">59.34%</div>
        </div>
        <div class="info-item">
          <div class="label">预计剩余时间</div>
          <div class="value">16分钟</div>
        </div>
      </div>

      <button 
        class="voice-toggle"
        :class="{ active: isVoiceActive }"
        @click="toggleVoice">
        {{ isVoiceActive ? '停止声纹治疗' : '启动声纹治疗' }}
      </button>

      <div class="voice-tip" :class="{ active: isVoiceActive }">
        {{ isVoiceActive ? '声纹治疗已启动' : '声纹治疗已停止' }}
      </div>

      <div class="wave-card">
        <div class="wave-title">声纹监测数据</div>
        <canvas ref="waveCanvas" class="wave-canvas" v-if="isVoiceActive"></canvas>
        <div class="wave-row" v-if="isVoiceActive">
          <div>基础频率：41次</div>
          <div>AC态：声学监测中</div>
        </div>
      </div>

      <div class="img-tabs">
        <button 
          class="img-tab" 
          :class="{ active: activeImg === 'original' }"
          @click="activeImg = 'original'">原始图
        </button>
        <button 
          class="img-tab" 
          :class="{ active: activeImg === 'mask' }"
          @click="activeImg = 'mask'">多光谱近红外图
        </button>
        <button 
          class="img-tab" 
          :class="{ active: activeImg === 'overlay' }"
          @click="activeImg = 'overlay'">病害检测图
        </button>
      </div>

      <div class="img-box">
        <img v-if="activeImg === 'original'" src="/src/assets/DEMO_001/rgb.jpg" class="plant-img">
        <img v-else-if="activeImg === 'mask'" src="/src/assets/DEMO_001/mask.jpg" class="plant-img">
        <img v-else-if="activeImg === 'overlay'" src="/src/assets/DEMO_001/overlay.jpg" class="plant-img">
      </div>

      <div class="disease-box">
        <div class="disease-title">根腐病</div>
        <div class="disease-item">1) 已自动启动声波治疗，请重点查看根系与茎基部。</div>
        <div class="disease-item">2) 建议立即降低湿度，使用药剂灌根，3天后复检。</div>
      </div>

      <button 
        v-if="!isRechecked" 
        class="recheck-btn" 
        @click="startRecheck">
        开始复检
      </button>

      <div v-else class="recheck-result-card">
        <div class="card-header">
          <div class="card-title">本次复检结果</div>
          <button class="detail-btn" @click="go('/diagnose')">查看详情</button>
        </div>
        <div class="card-body">
          <div class="row">
            <span class="label">复检状态：</span>
            <span class="value">已完成等待确认</span>
          </div>
          <div class="row">
            <span class="label">异常描述：</span>
            <span class="value">根系腐烂，茎基部水渍状褐变，典型根腐病症状</span>
          </div>
          <div class="row">
            <span class="label">处理建议：</span>
            <span class="value">立即降低土壤湿度，使用恶霉灵灌溉，3天后二次复检</span>
          </div>
        </div>
      </div>
    </main>

    <nav class="nav">
      <div class="nav-item" :class="{active: $route.path === '/home'}" @click="go('/home')">首页</div>
      <div class="nav-item" :class="{active: $route.path === '/evaluate'}" @click="go('/evaluate')">功能中心</div>
      <div class="nav-item" :class="{active: $route.path === '/diagnose'}" @click="go('/diagnose')">历史数据</div>
      <div class="nav-item" :class="{active: $route.path === '/drone'}" @click="go('/drone')">无人机管理</div>
      <div class="nav-item" :class="{active: $route.path === '/user-center'}" @click="go('/user-center')">个人中心</div>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const go = (path) => router.push(path)

const currentTime = ref('')
const activeImg = ref('original')
const waveCanvas = ref(null)
const isRechecked = ref(false)

const isVoiceActive = ref(false)
let timer = null
let anim = null

function toggleVoice() {
  isVoiceActive.value = !isVoiceActive.value
  if (isVoiceActive.value) {
    draw()
  } else {
    cancelAnimationFrame(anim)
  }
}

function startRecheck() {
  isRechecked.value = true
}

function updateTime() {
  const d = new Date()
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  currentTime.value = `${h}:${m}`
}

function draw() {
  const c = waveCanvas.value
  if (!c || !isVoiceActive.value) return
  const ctx = c.getContext('2d')
  const w = c.offsetWidth
  const h = c.offsetHeight
  c.width = w
  c.height = h
  ctx.clearRect(0,0,w,h)
  ctx.lineWidth = 2
  ctx.strokeStyle = '#1d9b67'
  ctx.beginPath()
  const t = Date.now() / 1000
  for (let x=0;x<w;x++) {
    const k = x/w
    const y = h/2 + Math.sin(k*30 + t*6) * 14 * Math.exp(-Math.pow((k-0.5)*5,2))
    x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y)
  }
  ctx.stroke()
  anim = requestAnimationFrame(draw)
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
  cancelAnimationFrame(anim)
})
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.page {
  width: 100%;
  height: 100vh;
  background: #f5f9f7;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: #1d9b67;
  padding: 8px 16px 16px;
  border-bottom-left-radius: 24px;
  border-bottom-right-radius: 24px;
}
.status-bar {
  color: #fff;
  font-size: 14px;
  padding: 4px 0;
}
.app-title {
  color: #fff;
  font-size: 20px;
  margin: 8px 0;
}
.app-subtitle {
  color: #fff;
  font-size: 14px;
  margin-bottom: 12px;
  opacity: 0.9;
}
.header-tabs {
  display: flex;
  gap: 8px;
}
.tab-item {
  flex: 1;
  background: rgba(255,255,255,0.2);
  color: #fff;
  text-align: center;
  padding: 8px 0;
  border-radius: 20px;
  font-size: 12px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.info-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.info-item {
  flex: 1;
  text-align: center;
}
.label {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}
.value {
  font-size: 15px;
  font-weight: bold;
  color: #1d9b67;
}
.value.warn {
  color: #f53f3f;
}

.voice-toggle {
  width: 100%;
  background: #e5f5ee;
  color: #1d9b67;
  border: none;
  border-radius: 12px;
  padding: 12px 0;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.3s;
}
.voice-toggle.active {
  background: #1d9b67;
  color: #fff;
}

.voice-tip {
  background: #f5f9f7;
  color: #666;
  text-align: center;
  padding: 10px;
  border-radius: 10px;
  font-size: 14px;
  margin-bottom: 12px;
  transition: all 0.3s;
}
.voice-tip.active {
  background: #1d9b67;
  color: #fff;
}

.wave-card {
  background: #fff;
  border-radius: 16px;
  padding: 14px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.wave-title {
  font-size: 14px;
  color: #1d9b67;
  margin-bottom: 8px;
}
.wave-canvas {
  width: 100%;
  height: 80px;
  background: #f8fdfa;
  border-radius: 12px;
}
.wave-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #333;
  margin-top: 6px;
}

.img-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.img-tab {
  flex: 1;
  background: #f0faf5;
  color: #333;
  border: none;
  border-radius: 10px;
  padding: 10px 0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.img-tab.active {
  background: #1d9b67;
  color: #fff;
}

.img-box {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 10px;
}
.plant-img {
  width: 100%;
  display: block;
}

.disease-box {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 12px;
}
.disease-title {
  font-size: 16px;
  font-weight: bold;
  color: #f53f3f;
  margin-bottom: 8px;
}
.disease-item {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 4px;
}

.recheck-btn {
  width: 100%;
  background: #1d9b67;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 14px 0;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 4px;
}

.recheck-result-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  margin-top: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 8px;
}
.card-title {
  font-size: 15px;
  font-weight: bold;
  color: #1d9b67;
}
.detail-btn {
  background: #1d9b67;
  color: #fff;
  border: none;
  padding: 6px 16px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
}
.card-body .row {
  display: flex;
  font-size: 14px;
  margin-bottom: 6px;
}
.card-body .label {
  width: 80px;
  color: #666;
}
.card-body .value {
  color: #333;
}

.nav {
  height: 56px;
  background: #fff;
  display: flex;
  align-items: center;
  border-top: 1px solid #eee;
}
.nav-item {
  flex: 1;
  text-align: center;
  font-size: 14px;
  color: #666;
  cursor: pointer;
}
.nav-item.active {
  color: #1d9b67;
  font-weight: bold;
}
</style>