<template>
  <div class="points-page">
    <NavBar title="我的积分" :fixed="true" :left-arrow="true" @click-left="goBack" />
    
    <div class="points-content">
      <!-- 积分卡片 -->
      <div class="points-card">
        <div class="points-balance">
          <span class="balance-label">我的积分</span>
          <span class="balance-value">{{ currentPoints }}</span>
        </div>
        <div class="points-tip">积分可用于兑换商品和优惠券</div>
      </div>

      <!-- 积分规则 -->
      <div class="rules-section">
        <div class="section-title">积分规则</div>
        <div class="rule-item">
          <van-icon name="plus" color="#ee0a24" />
          <span>每日签到 +10 积分</span>
        </div>
        <div class="rule-item">
          <van-icon name="plus" color="#ee0a24" />
          <span>连续签到3天 +5 积分/天</span>
        </div>
        <div class="rule-item">
          <van-icon name="plus" color="#ee0a24" />
          <span>连续签到7天 +10 积分/天</span>
        </div>
        <div class="rule-item">
          <van-icon name="minus" color="#999" />
          <span>兑换商品 -相应积分</span>
        </div>
      </div>

      <!-- 积分记录 -->
      <div class="records-section">
        <div class="section-title">积分记录</div>
        <van-empty v-if="records.length === 0" description="暂无积分记录" />
        <div v-else class="record-list">
          <div v-for="record in records" :key="record.id" class="record-item">
            <div class="record-info">
              <div class="record-type">{{ record.type }}</div>
              <div class="record-time">{{ record.time }}</div>
            </div>
            <div class="record-points" :class="record.points > 0 ? 'positive' : 'negative'">
              {{ record.points > 0 ? '+' : '' }}{{ record.points }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from '@/components/NavBar.vue'

const router = useRouter()
const currentPoints = ref(1250)

interface Record {
  id: number
  type: string
  time: string
  points: number
}

const records = ref<Record[]>([
  { id: 1, type: '每日签到', time: '2026-05-29 08:00', points: 10 },
  { id: 2, type: '每日签到', time: '2026-05-28 08:30', points: 10 },
  { id: 3, type: '兑换商品', time: '2026-05-27 15:20', points: -100 },
  { id: 4, type: '每日签到', time: '2026-05-27 09:00', points: 10 },
  { id: 5, type: '每日签到', time: '2026-05-26 08:15', points: 10 }
])

function goBack() {
  router.back()
}
</script>

<style scoped>
.points-page {
  background: #f7f8fa;
  min-height: 100vh;
}
.points-content {
  padding-top: 60px;
}
.points-card {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  margin: 12px;
  padding: 24px;
  border-radius: 12px;
  color: #fff;
}
.points-balance {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 12px;
}
.balance-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 8px;
}
.balance-value {
  font-size: 36px;
  font-weight: 600;
}
.points-tip {
  text-align: center;
  font-size: 12px;
  opacity: 0.8;
}
.rules-section, .records-section {
  background: #fff;
  margin: 12px;
  padding: 16px;
  border-radius: 8px;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}
.rule-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  font-size: 14px;
  color: #666;
}
.record-list {
  max-height: 400px;
  overflow-y: auto;
}
.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.record-item:last-child {
  border-bottom: none;
}
.record-info {
  flex: 1;
}
.record-type {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
}
.record-time {
  font-size: 12px;
  color: #999;
}
.record-points {
  font-size: 16px;
  font-weight: 600;
}
.record-points.positive {
  color: #ee0a24;
}
.record-points.negative {
  color: #999;
}
</style>
