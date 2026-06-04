<template>
  <div class="coupons-page">
    <NavBar title="我的优惠券" :fixed="true" :left-arrow="true" @click-left="goBack" />
    
    <div class="coupons-content">
      <van-tabs v-model:active="activeTab" sticky offset-top="46">
        <van-tab title="可用" name="available" />
        <van-tab title="已使用" name="used" />
        <van-tab title="已过期" name="expired" />
      </van-tabs>

      <div class="coupon-list">
        <van-empty v-if="filteredCoupons.length === 0" description="暂无优惠券" />
        
        <div v-else v-for="coupon in filteredCoupons" :key="coupon.id" class="coupon-card" :class="{ disabled: coupon.status !== 'available' }">
          <div class="coupon-left">
            <div class="coupon-value">
              <span class="value-symbol">¥</span>
              <span class="value-amount">{{ coupon.value }}</span>
            </div>
            <div class="coupon-condition">{{ coupon.condition }}</div>
          </div>
          
          <div class="coupon-right">
            <div class="coupon-name">{{ coupon.name }}</div>
            <div class="coupon-desc">{{ coupon.desc }}</div>
            <div class="coupon-time">有效期至: {{ coupon.endTime }}</div>
            <van-button v-if="coupon.status === 'available'" size="small" type="primary" @click="useCoupon(coupon)">立即使用</van-button>
            <div v-else class="coupon-status-text">{{ getStatusText(coupon.status) }}</div>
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
const activeTab = ref('available')

interface Coupon {
  id: number
  name: string
  value: number
  condition: string
  desc: string
  endTime: string
  status: 'available' | 'used' | 'expired'
}

const coupons = ref<Coupon[]>([
  {
    id: 1,
    name: '新人专享券',
    value: 20,
    condition: '满100可用',
    desc: '限新用户首次使用',
    endTime: '2026-06-30',
    status: 'available'
  },
  {
    id: 2,
    name: '满减券',
    value: 50,
    condition: '满300可用',
    desc: '全场通用',
    endTime: '2026-06-15',
    status: 'available'
  },
  {
    id: 3,
    name: '限时折扣券',
    value: 30,
    condition: '满200可用',
    desc: '限指定商品',
    endTime: '2026-05-20',
    status: 'used'
  },
  {
    id: 4,
    name: '生日特惠券',
    value: 100,
    condition: '满500可用',
    desc: '生日当月可用',
    endTime: '2026-04-01',
    status: 'expired'
  }
])

const filteredCoupons = computed(() => {
  const statusMap: Record<string, string> = {
    'available': 'available',
    'used': 'used',
    'expired': 'expired'
  }
  return coupons.value.filter(c => c.status === statusMap[activeTab.value])
})

function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    'used': '已使用',
    'expired': '已过期'
  }
  return texts[status] || ''
}

function useCoupon(coupon: Coupon) {
  showToast(`使用 ${coupon.name}`)
  router.push('/category')
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.coupons-page {
  background: #f7f8fa;
  min-height: 100vh;
}
.coupons-content {
  padding-top: 46px;
}
.coupon-list {
  padding: 12px;
}
.coupon-card {
  display: flex;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}
.coupon-card.disabled {
  opacity: 0.6;
}
.coupon-left {
  width: 100px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.coupon-value {
  display: flex;
  align-items: baseline;
}
.value-symbol {
  font-size: 14px;
}
.value-amount {
  font-size: 32px;
  font-weight: 600;
}
.coupon-condition {
  font-size: 11px;
  opacity: 0.9;
  margin-top: 4px;
}
.coupon-right {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
}
.coupon-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}
.coupon-desc {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}
.coupon-time {
  font-size: 11px;
  color: #999;
  margin-bottom: 8px;
}
.coupon-status-text {
  font-size: 12px;
  color: #999;
}
</style>
