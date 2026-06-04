<template>
  <div class="redpackets-page">
    <NavBar title="我的红包" :fixed="true" :left-arrow="true" @click-left="goBack" />
    
    <div class="redpackets-content">
      <div class="redpacket-balance">
        <div class="balance-label">我的红包</div>
        <div class="balance-value">
          <span class="value-symbol">¥</span>
          <span class="value-amount">{{ totalBalance }}</span>
        </div>
      </div>

      <div class="redpacket-list">
        <van-empty v-if="redpackets.length === 0" description="暂无红包" />
        
        <div v-else v-for="redpacket in redpackets" :key="redpacket.id" class="redpacket-card" :class="{ disabled: redpacket.status !== 'available' }">
          <div class="redpacket-left">
            <div class="redpacket-value">
              <span class="value-symbol">¥</span>
              <span class="value-amount">{{ redpacket.value }}</span>
            </div>
            <div class="redpacket-condition">{{ redpacket.condition }}</div>
          </div>
          
          <div class="redpacket-right">
            <div class="redpacket-name">{{ redpacket.name }}</div>
            <div class="redpacket-desc">{{ redpacket.desc }}</div>
            <div class="redpacket-time">有效期至: {{ redpacket.endTime }}</div>
            <van-button v-if="redpacket.status === 'available'" size="small" type="danger" @click="useRedpacket(redpacket)">立即使用</van-button>
            <div v-else class="redpacket-status-text">{{ getStatusText(redpacket.status) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import NavBar from '@/components/NavBar.vue'

const router = useRouter()

interface Redpacket {
  id: number
  name: string
  value: number
  condition: string
  desc: string
  endTime: string
  status: 'available' | 'used' | 'expired'
}

const redpackets = ref<Redpacket[]>([
  {
    id: 1,
    name: '新人红包',
    value: 50,
    condition: '满200可用',
    desc: '限新用户首次使用',
    endTime: '2026-06-30',
    status: 'available'
  },
  {
    id: 2,
    name: '满减红包',
    value: 20,
    condition: '满100可用',
    desc: '全场通用',
    endTime: '2026-06-15',
    status: 'available'
  },
  {
    id: 3,
    name: '限时红包',
    value: 100,
    condition: '满500可用',
    desc: '限指定商品',
    endTime: '2026-05-20',
    status: 'used'
  }
])

const totalBalance = computed(() => {
  return redpackets.value
    .filter(r => r.status === 'available')
    .reduce((sum, r) => sum + r.value, 0)
    .toFixed(2)
})

function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    'used': '已使用',
    'expired': '已过期'
  }
  return texts[status] || ''
}

function useRedpacket(redpacket: Redpacket) {
  showToast(`使用 ${redpacket.name}`)
  router.push('/category')
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.redpackets-page {
  background: #f7f8fa;
  min-height: 100vh;
}
.redpackets-content {
  padding-top: 60px;
}
.redpacket-balance {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  margin: 12px;
  padding: 24px;
  border-radius: 12px;
  color: #fff;
  text-align: center;
}
.balance-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 8px;
}
.balance-value {
  display: flex;
  align-items: baseline;
  justify-content: center;
}
.value-symbol {
  font-size: 20px;
}
.value-amount {
  font-size: 40px;
  font-weight: 600;
}
.redpacket-list {
  padding: 0 12px 12px;
}
.redpacket-card {
  display: flex;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}
.redpacket-card.disabled {
  opacity: 0.6;
}
.redpacket-left {
  width: 100px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.redpacket-value {
  display: flex;
  align-items: baseline;
}
.value-symbol {
  font-size: 14px;
}
.value-amount {
  font-size: 28px;
  font-weight: 600;
}
.redpacket-condition {
  font-size: 11px;
  opacity: 0.9;
  margin-top: 4px;
}
.redpacket-right {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
}
.redpacket-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}
.redpacket-desc {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}
.redpacket-time {
  font-size: 11px;
  color: #999;
  margin-bottom: 8px;
}
.redpacket-status-text {
  font-size: 12px;
  color: #999;
}
</style>
