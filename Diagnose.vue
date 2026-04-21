<template>
  <div class="page">
    <div class="header-bar">
      <button class="back-btn" @click="goBack">返回</button>
      <h1 class="app-title">历史问题记录</h1>
    </div>

    <div class="content-box">
      <div class="history-section">
        <div class="history-header">
          <h2 class="history-title">历史问题区域</h2>
          <p class="history-desc">查看地块问题</p >
        </div>
        
        <div class="history-list">
          <div 
            class="history-item" 
            v-for="item in historyList" 
            :key="item.id"
            @click="showDetail(item)"
          >
            <div class="history-item-header">
              <span class="history-date">{{ item.date }}</span>
              <span class="history-block">{{ item.block }}</span>
            </div>
            <div class="history-item-body">
              <h3 class="history-disease">{{ item.primary_pest }}</h3>
              <p class="history-score">健康评分：{{ item.fused_score }} | 等级：{{ item.final_level }}</p >
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-modal" v-if="showDetailModal" @click="closeDetail">
      <div class="detail-card" @click.stop>
        <div class="detail-header">
          <h2>诊断详细数据</h2>
          <button class="close-btn" @click="closeDetail">×</button>
        </div>

        <div class="detail-body" v-if="currentItem">
          <div class="detail-row">
            <span>检测时间：</span>
            <span>{{ currentItem.timestamp }}</span>
          </div>
          <div class="detail-row">
            <span>检测地块：</span>
            <span>{{ currentItem.block }}</span>
          </div>
          <div class="detail-row">
            <span>综合评分：</span>
            <span>{{ currentItem.fused_score }}</span>
          </div>
          <div class="detail-row">
            <span>健康等级：</span>
            <span class="level">{{ currentItem.final_level }}</span>
          </div>
          <div class="detail-row">
            <span>主要病害：</span>
            <span class="disease">{{ currentItem.primary_pest }}</span>
          </div>
          <div class="detail-row">
            <span>置信度：</span>
            <span>{{ (currentItem.confidence * 100).toFixed(1) }}%</span>
          </div>

          <div class="detail-row">
            <span>是否复检：</span>
            <span>{{ currentItem.isRechecked }}</span>
          </div>

          <div class="detail-row" v-if="currentItem.isRechecked === '是'">
            <span>复检结果：</span>
            <span>{{ currentItem.recheckResult }}</span>
          </div>

          <div class="img-row">
            <span>原始图像：</span>
            <img :src="currentItem.imgOriginal" class="detail-img">
          </div>
          <div class="img-row">
            <span>病害图像：</span>
            <img :src="currentItem.imgDisease" class="detail-img">
          </div>

          <div class="divider"></div>

          <div class="detail-row">
            <span>叶绿素：</span>
            <span>{{ currentItem.physiology.chlorophyll }}</span>
          </div>
          <div class="detail-row">
            <span>含水率：</span>
            <span>{{ currentItem.physiology.fmc }}%</span>
          </div>
          <div class="detail-row">
            <span>含氮量：</span>
            <span>{{ currentItem.physiology.nitrogen }}</span>
          </div>

          <div class="divider"></div>

          <div class="advice-box">
            <div class="advice-title">防治建议</div>
            <div class="advice-content">{{ currentItem.disease_advice.treatment }}</div>
          </div>

          <button class="recheck-plan-btn" @click="addRecheckPlan">
            加入再次复检计划
          </button>

          <div class="recurrent-tip" v-if="isRecurrent">
            ⚠️ 该地块近1个月多次出现同类病害，属于**老问题复发**
          </div>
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
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import request from '@/api'

import DEMO001_overlay from '@/assets/DEMO_001/overlay.jpg'
import DEMO001_rgb from '@/assets/DEMO_001/rgb.jpg'
import DEMO002_overlay from '@/assets/DEMO_002/overlay.jpg'
import DEMO002_rgb from '@/assets/DEMO_002/rgb.jpg'
import DEMO003_overlay from '@/assets/DEMO_003/overlay.jpg'
import DEMO003_rgb from '@/assets/DEMO_003/rgb.jpg'
import DEMO004_overlay from '@/assets/DEMO_004/overlay.jpg'
import DEMO004_rgb from '@/assets/DEMO_004/rgb.jpg'

const router = useRouter()
const route = useRoute()
const goBack = () => router.back()
const go = (path) => router.push(path)

const showDetailModal = ref(false)
const currentItem = ref(null)
const historyList = ref([])

const showDetail = (item) => {
  currentItem.value = { ...item }
  showDetailModal.value = true
}

const closeDetail = () => {
  showDetailModal.value = false
}

const addRecheckPlan = () => {
  alert('已加入复检计划：' + currentItem.value.block)
  closeDetail()
}

const isRecurrent = computed(() => {
  if (!currentItem.value) return false
  const block = currentItem.value.block
  const disease = currentItem.value.primary_pest
  const count = historyList.value.filter(
    i => i.block === block && i.primary_pest === disease
  ).length
  return count >= 2
})

// 你原来的预制数据（接口失败时 fallback）
const mockHistoryData = [
  {
    id: 3,
    date: '2026-03-31',
    block: '山大威海西北侧试验田',
    timestamp: '2026-03-31 09:40:15',
    fused_score: 38.72,
    final_level: '中度异常',
    confidence: 0.88,
    primary_pest: '霜霉风险',
    physiology: { chlorophyll: 22.12, fmc: 1.38, nitrogen: 8.61 },
    disease_advice: { treatment: '霜霉病初期，使用霜霉威盐酸盐，控制灌溉。' },
    recheckResult: '复检好转，病情稳定',
    isRechecked: '是',
    imgOriginal: DEMO003_rgb,
    imgDisease: DEMO003_overlay
  },
  {
    id: 2,
    date: '2026-03-28',
    block: '山大威海海洋学院试验田',
    timestamp: '2026-03-28 10:15:22',
    fused_score: 48.1,
    final_level: '轻度异常',
    confidence: 0.91,
    primary_pest: '蚜虫风险',
    physiology: { chlorophyll: 27.23, fmc: 1.56, nitrogen: 9.12 },
    disease_advice: { treatment: '蚜虫初发，喷施吡虫啉，减少田间湿度。' },
    recheckResult: '复检正常，虫害已控制',
    isRechecked: '是',
    imgOriginal: DEMO002_rgb,
    imgDisease: DEMO002_overlay
  },
  {
    id: 1,
    date: '2026-03-25',
    block: '山大威海植物园试验田',
    timestamp: '2026-03-25 14:22:11',
    fused_score: 41.64,
    final_level: '中度异常',
    confidence: 0.89,
    primary_pest: '叶斑病',
    physiology: { chlorophyll: 24.64, fmc: 1.43, nitrogen: 8.95 },
    disease_advice: { treatment: '发现少量叶斑，建议摘除病叶并喷施苯醚甲环唑，加强通风。' },
    recheckResult: '复检正常，风险降低',
    isRechecked: '是',
    imgOriginal: DEMO004_rgb,
    imgDisease: DEMO004_overlay
  },
  {
    id: 4,
    date: new Date().toISOString().split('T')[0],
    block: '山大威海植物园试验田',
    timestamp: new Date().toLocaleString(),
    fused_score: 41.64,
    final_level: '中度异常',
    confidence: 0.89,
    primary_pest: '根腐病',
    physiology: { chlorophyll: 27.87, fmc: 1.41, nitrogen: 8.83 },
    disease_advice: { treatment: '根腐风险，减少浇水，使用恶霉灵灌根，加强排水。' },
    recheckResult: '复检需继续防治',
    isRechecked: '是',
    imgOriginal: DEMO001_rgb,
    imgDisease: DEMO001_overlay
  }
]

// 从后端拉取真实历史记录
const fetchHistoryList = async () => {
  try {
    const res = await request.get('/prescription/history')
    historyList.value = res.data || mockHistoryData
  } catch (err) {
    console.error('获取历史记录失败，使用本地模拟数据', err)
    historyList.value = mockHistoryData
  }
}

onMounted(() => {
  fetchHistoryList()
})

onUnmounted(() => {})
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
  background: #f7fbf9;
  padding-top: env(safe-area-inset-top);
  padding-bottom: 70px;
}

.header-bar {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background: transparent;
  gap: 16px;
}

.back-btn {
  background: #1d9b67;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 12px;
  cursor: pointer;
}

.app-title {
  font-size: 20px;
  font-weight: 600;
  color: #1d9b67;
}

.content-box {
  padding: 0 20px;
}

.history-section {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 3px 12px rgba(0,55,33,.06);
  margin-top: 20px;
}

.history-header {
  margin-bottom: 16px;
}

.history-title {
  font-size: 18px;
  font-weight: 600;
  color: #1d9b67;
}

.history-desc {
  font-size: 13px;
  color: #666;
  margin-top: 4px;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  background: #f0faf5;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: 0.2s;
}
.history-item:active {
  transform: scale(0.98);
}

.history-item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.history-date {
  font-size: 14px;
  color: #666;
}

.history-block {
  font-size: 14px;
  color: #666;
}

.history-disease {
  font-size: 16px;
  font-weight: 600;
  color: #2d7957;
  margin-bottom: 4px;
}

.history-score {
  font-size: 14px;
  color: #666;
}

.detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.detail-card {
  width: 100%;
  max-width: 500px;
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  max-height: 85vh;
  overflow-y: auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.detail-header h2 {
  font-size: 19px;
  color: #1d9b67;
  font-weight: 600;
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f0f0f0;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.detail-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  color: #333;
  align-items: center;
}

.img-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  color: #333;
}

.detail-img {
  max-width: 120px;
  max-height: 120px;
  border-radius: 8px;
  object-fit: cover;
}

.level {
  color: #ff6b35;
  font-weight: 600;
}

.disease {
  color: #e63946;
  font-weight: 600;
}

.divider {
  height: 1px;
  background: #eee;
  margin: 8px 0;
}

.advice-box {
  background: #f0faf5;
  padding: 12px;
  border-radius: 12px;
  margin-top: 8px;
}

.advice-title {
  font-size: 15px;
  font-weight: 600;
  color: #1d9b67;
  margin-bottom: 6px;
}

.advice-content {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}

.recheck-plan-btn {
  width: 100%;
  background: #1d9b67;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 12px 0;
  font-size: 15px;
  font-weight: 500;
  margin-top: 12px;
  cursor: pointer;
}

.recurrent-tip {
  background: #fff4e5;
  color: #e65100;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin-top: 10px;
  text-align: center;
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