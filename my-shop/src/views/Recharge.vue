<template>
  <div class="recharge-page">
    <van-nav-bar left-arrow @click-left="router.back()" title="充值中心" />

    <div class="balance-card">
      <div class="balance-info">
        <p class="balance-label">账户余额</p>
        <p class="balance-amount">¥{{ userInfo.balance?.toFixed(2) || '0.00' }}</p>
      </div>
      <div class="balance-icon">
        <van-icon name="balance-o" size="40" color="#fff" />
      </div>
    </div>

    <div class="recharge-section">
      <h3 class="section-title">选择充值金额</h3>
      <div class="recharge-options">
        <div
          v-for="option in rechargeOptions"
          :key="option.amount"
          :class="['option-item', selectedAmount === option.amount ? 'active' : '']"
          @click="selectedAmount = option.amount"
        >
          <p class="option-amount">¥{{ option.amount }}</p>
          <p v-if="option.bonus > 0" class="option-bonus">送¥{{ option.bonus }}</p>
          <p v-else class="option-bonus-empty"></p>
        </div>
      </div>

      <div class="custom-amount">
        <span class="custom-label">自定义金额</span>
        <van-field
          v-model="customAmount"
          type="number"
          placeholder="请输入充值金额"
          @focus="selectedAmount = 0"
        />
      </div>
    </div>

    <div class="payment-section">
      <h3 class="section-title">支付方式</h3>
      <van-radio-group v-model="paymentMethod" direction="horizontal">
        <van-radio name="wechat" icon-size="20">
          <template #icon>
            <van-icon name="wechat" color="#07c160" size="24" />
          </template>
          微信支付
        </van-radio>
        <van-radio name="alipay" icon-size="20">
          <template #icon>
            <van-icon name="alipay" color="#1677ff" size="24" />
          </template>
          支付宝
        </van-radio>
        <van-radio name="bankcard" icon-size="20">
          <template #icon>
            <van-icon name="card" color="#666" size="24" />
          </template>
          银行卡
        </van-radio>
      </van-radio-group>
    </div>

    <div class="recharge-tip">
      <van-icon name="info-o" size="16" color="#999" />
      <span>充值金额将直接到账账户余额，支持微信、支付宝、银行卡支付</span>
    </div>

    <van-button
      type="danger"
      block
      round
      class="recharge-btn"
      :disabled="!finalAmount"
      @click="handleRecharge"
      :loading="loading"
    >
      立即充值 ¥{{ finalAmount || '0' }}
    </van-button>

    <div class="recharge-records">
      <h3 class="section-title">充值记录</h3>
      <van-list :finished="true" finished-text="没有更多了">
        <div v-for="record in rechargeRecords" :key="record.id" class="record-item">
          <div class="record-left">
            <p class="record-amount">+¥{{ record.amount }}</p>
            <p class="record-date">{{ formatDate(record.created_at) }}</p>
          </div>
          <div class="record-right">
            <p :class="['record-status', record.status === 1 ? 'success' : 'failed']">
              {{ record.status === 1 ? '成功' : '失败' }}
            </p>
            <p v-if="record.bonus > 0" class="record-bonus">赠送¥{{ record.bonus }}</p>
          </div>
        </div>
        <div v-if="rechargeRecords.length === 0" class="no-records">
          暂无充值记录
        </div>
      </van-list>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showSuccessToast } from 'vant'
import request from '@/api'

const router = useRouter()
const loading = ref(false)

const userInfo = ref({
  balance: 0,
  points: 0
})

const rechargeOptions = ref([
  { amount: 10, label: '¥10', bonus: 0 },
  { amount: 50, label: '¥50', bonus: 0 },
  { amount: 100, label: '¥100', bonus: 10 },
  { amount: 200, label: '¥200', bonus: 20 },
  { amount: 500, label: '¥500', bonus: 60 },
  { amount: 1000, label: '¥1000', bonus: 150 }
])

const selectedAmount = ref(0)
const customAmount = ref('')
const paymentMethod = ref('wechat')
const rechargeRecords = ref<any[]>([])

const finalAmount = computed(() => {
  if (customAmount.value) {
    return parseFloat(customAmount.value) || 0
  }
  return selectedAmount.value
})

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

const getUserInfo = async () => {
  try {
    const data = await request.get('/users/info')
    userInfo.value = {
      balance: data.balance || 0,
      points: data.points || 0
    }
  } catch (error) {
    console.error('获取用户信息失败', error)
  }
}

const getRechargeRecords = async () => {
  try {
    const data = await request.get('/recharge/records')
    rechargeRecords.value = data || []
  } catch (error) {
    console.error('获取充值记录失败', error)
  }
}

const handleRecharge = async () => {
  if (!finalAmount.value || finalAmount.value <= 0) {
    showToast('请选择或输入充值金额')
    return
  }

  loading.value = true
  try {
    const result = await request.post('/recharge', {
      amount: finalAmount.value,
      payment_method: paymentMethod.value
    })

    userInfo.value.balance = result.newBalance
    showSuccessToast(`充值成功！${result.bonus > 0 ? `赠送¥${result.bonus}` : ''}`)
    selectedAmount.value = 0
    customAmount.value = ''
    getRechargeRecords()
  } catch (error: any) {
    showToast(error.message || '充值失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getUserInfo()
  getRechargeRecords()
})
</script>

<style scoped lang="scss">
.recharge-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

.balance-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  padding: 30px 20px;
  margin-bottom: 12px;
}

.balance-info {
  .balance-label {
    font-size: 14px;
    opacity: 0.9;
    margin-bottom: 8px;
  }
  .balance-amount {
    font-size: 36px;
    font-weight: 600;
  }
}

.recharge-section,
.payment-section {
  background: #fff;
  padding: 16px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.recharge-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.option-item {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 16px 12px;
  text-align: center;
  border: 2px solid transparent;
  transition: all 0.3s;

  &.active {
    background: #fff0f0;
    border-color: #ee0a24;
  }

  .option-amount {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }

  .option-bonus {
    font-size: 12px;
    color: #ee0a24;
    margin-top: 4px;
  }

  .option-bonus-empty {
    height: 18px;
    margin-top: 4px;
  }
}

.custom-amount {
  display: flex;
  align-items: center;
  gap: 12px;

  .custom-label {
    font-size: 14px;
    color: #666;
    white-space: nowrap;
  }

  :deep(.van-field) {
    flex: 1;
    padding: 8px 12px;
    background: #f5f5f5;
    border-radius: 8px;
  }
}

.payment-section {
  :deep(.van-radio-group) {
    display: flex;
    justify-content: space-around;
  }

  :deep(.van-radio) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.recharge-tip {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding: 12px 16px;
  font-size: 12px;
  color: #999;
  line-height: 1.5;
}

.recharge-btn {
  margin: 16px;
  height: 48px;
  font-size: 16px;
}

.recharge-records {
  background: #fff;
  padding: 16px;
  margin-top: 12px;

  .record-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .record-left {
    .record-amount {
      font-size: 16px;
      font-weight: 600;
      color: #ee0a24;
    }
    .record-date {
      font-size: 12px;
      color: #999;
      margin-top: 4px;
    }
  }

  .record-right {
    text-align: right;
    .record-status {
      font-size: 14px;
      &.success {
        color: #07c160;
      }
      &.failed {
        color: #999;
      }
    }
    .record-bonus {
      font-size: 12px;
      color: #07c160;
      margin-top: 4px;
    }
  }

  .no-records {
    text-align: center;
    padding: 30px;
    color: #999;
    font-size: 14px;
  }
}
</style>
