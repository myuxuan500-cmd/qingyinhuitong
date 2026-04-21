<template>
  <div class="page">
    <div class="top-bar">
      <button class="back-btn" @click="go('/evaluate')">返回</button>
      <h1 class="page-title">干预执行与评估</h1>
    </div>

    <div class="content-container">
      <div class="menu-item" @click="openTemplateModal">
        <div class="menu-title">套用干预模板</div>
        <div class="menu-subtitle">声学+灌溉组合模板</div>
      </div>

      <div class="menu-item" @click="openRecordModal">
        <div class="menu-title">查看执行记录</div>
        <div class="menu-subtitle">历史干预执行详情</div>
      </div>

      <div class="menu-item" @click="openReportModal">
        <div class="menu-title">生成评估报告</div>
        <div class="menu-subtitle">长势、风险、效果汇总</div>
      </div>

      <div class="menu-item" @click="openSuggestionModal">
        <div class="menu-title">查看指导建议</div>
        <div class="menu-subtitle">每日作业清单</div>
      </div>
    </div>

    <!-- 1. 套用干预模板弹窗 -->
    <div class="modal-overlay" v-if="showTemplateModal" @click="closeTemplateModal">
      <div class="modal-card" @click.stop>
        <div class="modal-header">
          <h3>选择干预模板</h3>
          <button class="modal-close" @click="closeTemplateModal">×</button>
        </div>
        <div class="modal-body">
          <div class="template-item" @click="applyTemplate('standard')">
            <div class="template-name">标准模板（声学+灌溉）</div>
            <div class="template-desc">2000Hz声波 10min + 节水灌溉 8min</div>
          </div>
          <div class="template-item" @click="applyTemplate('high')">
            <div class="template-name">强化模板（高频率声学）</div>
            <div class="template-desc">2500Hz声波 15min + 精准灌溉 5min</div>
          </div>
          <div class="template-item" @click="applyTemplate('low')">
            <div class="template-name">温和模板（低频率声学）</div>
            <div class="template-desc">1500Hz声波 8min + 轻量灌溉 3min</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. 执行记录弹窗 -->
    <div class="modal-overlay" v-if="showRecordModal" @click="closeRecordModal">
      <div class="modal-card" @click.stop>
        <div class="modal-header">
          <h3>历史执行记录</h3>
          <button class="modal-close" @click="closeRecordModal">×</button>
        </div>
        <div class="modal-body">
          <div class="record-item" v-for="item in recordList" :key="item.id">
            <div class="record-top">
              <span class="record-block">{{ item.block }}</span>
              <span class="record-time">{{ item.time }}</span>
            </div>
            <div class="record-bottom">
              <span class="record-type">{{ item.type }}</span>
              <span class="record-status">{{ item.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. 评估报告弹窗 -->
    <div class="modal-overlay" v-if="showReportModal" @click="closeReportModal">
      <div class="modal-card" @click.stop>
        <div class="modal-header">
          <h3>干预效果评估报告</h3>
          <button class="modal-close" @click="closeReportModal">×</button>
        </div>
        <div class="modal-body report-body">
          <div class="report-row">
            <span>地块：</span>
            <span>山大威海植物园试验田</span>
          </div>
          <div class="report-row">
            <span>作物：</span>
            <span>七叶一枝花</span>
          </div>
          <div class="report-row">
            <span>干预类型：</span>
            <span>声学刺激 + 节水灌溉</span>
          </div>
          <div class="report-row">
            <span>执行时间：</span>
            <span>2026/04/06 15:30</span>
          </div>
          <div class="divider"></div>
          <div class="report-row">
            <span>长势改善：</span>
            <span class="status-good">良好（+12%）</span>
          </div>
          <div class="report-row">
            <span>风险下降：</span>
            <span class="status-good">已解除</span>
          </div>
          <div class="report-row">
            <span>综合评分：</span>
            <span>89分</span>
          </div>
          <button class="report-btn">导出PDF报告</button>
        </div>
      </div>
    </div>

    <!-- 4. 指导建议弹窗 -->
    <div class="modal-overlay" v-if="showSuggestionModal" @click="closeSuggestionModal">
      <div class="modal-card" @click.stop>
        <div class="modal-header">
          <h3>今日作业指导建议</h3>
          <button class="modal-close" @click="closeSuggestionModal">×</button>
        </div>
        <div class="modal-body">
          <div class="task-item">1. 对七叶一枝花进行声学干预 10 分钟</div>
          <div class="task-item">2. 开启节水灌溉，保持湿度 60%~65%</div>
          <div class="task-item">3. 巡检地块，观察叶片长势与病虫害</div>
          <div class="task-item">4. 记录环境温湿度并上传系统</div>
          <div class="task-item">5. 对异常植株进行标记并复检</div>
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

// 弹窗状态
const showTemplateModal = ref(false)
const showRecordModal = ref(false)
const showReportModal = ref(false)
const showSuggestionModal = ref(false)

// 执行记录数据
const recordList = ref([
  { id: 1, block: '植物园试验田', time: '04-06 15:30', type: '标准模板', status: '执行完成' },
  { id: 2, block: '海洋学院试验田', time: '04-05 10:10', type: '强化模板', status: '执行完成' },
  { id: 3, block: '西北侧试验田', time: '04-04 09:05', type: '温和模板', status: '执行完成' }
])

// 打开/关闭弹窗
const openTemplateModal = () => showTemplateModal.value = true
const closeTemplateModal = () => showTemplateModal.value = false
const openRecordModal = () => showRecordModal.value = true
const closeRecordModal = () => showRecordModal.value = false
const openReportModal = () => showReportModal.value = true
const closeReportModal = () => showReportModal.value = false
const openSuggestionModal = () => showSuggestionModal.value = true
const closeSuggestionModal = () => showSuggestionModal.value = false

// 套用模板
const applyTemplate = (type) => {
  const templateMap = {
    standard: '标准模板（声学+灌溉）',
    high: '强化模板（高频率声学）',
    low: '温和模板（低频率声学）'
  }
  alert(`已套用${templateMap[type]}，将执行对应干预任务`)
  closeTemplateModal()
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
  background: #f7fbf9;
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
  font-size: 16px;
  cursor: pointer;
}
.page-title {
  font-size: 22px;
  font-weight: 600;
  color: #1d9b67;
}
.content-container {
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

/* 弹窗样式 */
.modal-overlay {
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
.modal-card {
  width: 100%;
  max-width: 500px;
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  max-height: 80vh;
  overflow-y: auto;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.modal-header h3 {
  font-size: 18px;
  color: #1d9b67;
  font-weight: 600;
}
.modal-close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f0f0f0;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
.modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.template-item {
  padding: 14px;
  border-radius: 8px;
  background: #f0faf5;
  cursor: pointer;
}
.template-name {
  font-size: 15px;
  font-weight: 500;
  color: #333;
  margin-bottom: 2px;
}
.template-desc {
  font-size: 13px;
  color: #888;
}
.record-item {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.record-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}
.record-block {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}
.record-time {
  font-size: 13px;
  color: #999;
}
.record-bottom {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
}
.record-status {
  color: #1d9b67;
  font-weight: 500;
}
.report-body {
  gap: 10px;
}
.report-row {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  color: #333;
  padding: 6px 0;
}
.status-good {
  color: #1d9b67;
  font-weight: 500;
}
.divider {
  height: 1px;
  background: #f0f0f0;
  margin: 8px 0;
}
.report-btn {
  width: 100%;
  background: #1d9b67;
  color: #fff;
  border: none;
  padding: 12px 0;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 500;
  margin-top: 12px;
  cursor: pointer;
}
.task-item {
  font-size: 15px;
  color: #333;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}
.task-item:last-child {
  border-bottom: none;
}

/* 底部导航 */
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