<template>
  <div class="orders-page">
    <NavBar title="我的订单" :fixed="true" :left-arrow="true" @click-left="goBack" />

    <van-tabs v-model="activeTab" class="order-tabs">
      <van-tab title="全部" name="all">
        <div class="order-list">
          <div v-for="order in allOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-no">订单号: {{ order.orderNo }}</span>
              <span class="order-status" :class="order.status">{{ getStatusText(order.status) }}</span>
            </div>
            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <van-image :src="item.image" width="80" height="80" round fit="cover" />
                <div class="item-info">
                  <p class="item-name">{{ item.name }}</p>
                  <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
                  <p class="item-qty">x{{ item.quantity }}</p>
                </div>
              </div>
            </div>
            <div class="order-footer">
              <span class="total-price">合计: <strong>¥{{ order.totalPrice.toFixed(2) }}</strong></span>
              <div class="order-actions">
                <van-button v-if="order.status === 'pending'" size="small" plain @click="cancelOrder(order.id)">取消订单</van-button>
                <van-button v-if="order.status === 'pending'" size="small" type="primary" @click="payOrder(order.id)">立即支付</van-button>
                <van-button v-if="order.status === 'paid'" size="small" type="primary" @click="shipOrder(order.id)">确认发货</van-button>
                <van-button v-if="order.status === 'shipped'" size="small" type="primary" @click="confirmReceipt(order.id)">确认收货</van-button>
                <van-button v-if="order.status === 'completed'" size="small" plain @click="goDetail(order.id)">查看详情</van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-if="!allOrders.length" description="暂无订单" />
      </van-tab>
      <van-tab title="待付款" name="pending">
        <div class="order-list">
          <div v-for="order in orderStore.pendingOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-no">订单号: {{ order.orderNo }}</span>
              <span class="order-status pending">待付款</span>
            </div>
            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <van-image :src="item.image" width="80" height="80" round fit="cover" />
                <div class="item-info">
                  <p class="item-name">{{ item.name }}</p>
                  <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
                  <p class="item-qty">x{{ item.quantity }}</p>
                </div>
              </div>
            </div>
            <div class="order-footer">
              <span class="total-price">合计: <strong>¥{{ order.totalPrice.toFixed(2) }}</strong></span>
              <div class="order-actions">
                <van-button size="small" plain @click="cancelOrder(order.id)">取消订单</van-button>
                <van-button size="small" type="primary" @click="payOrder(order.id)">立即支付</van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-if="!orderStore.pendingOrders.length" description="暂无待付款订单" />
      </van-tab>
      <van-tab title="待发货" name="paid">
        <div class="order-list">
          <div v-for="order in orderStore.paidOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-no">订单号: {{ order.orderNo }}</span>
              <span class="order-status paid">待发货</span>
            </div>
            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <van-image :src="item.image" width="80" height="80" round fit="cover" />
                <div class="item-info">
                  <p class="item-name">{{ item.name }}</p>
                  <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
                  <p class="item-qty">x{{ item.quantity }}</p>
                </div>
              </div>
            </div>
            <div class="order-footer">
              <span class="total-price">合计: <strong>¥{{ order.totalPrice.toFixed(2) }}</strong></span>
              <div class="order-actions">
                <van-button size="small" type="primary" @click="shipOrder(order.id)">确认发货</van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-if="!orderStore.paidOrders.length" description="暂无待发货订单" />
      </van-tab>
      <van-tab title="待收货" name="shipped">
        <div class="order-list">
          <div v-for="order in orderStore.shippedOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-no">订单号: {{ order.orderNo }}</span>
              <span class="order-status shipped">待收货</span>
            </div>
            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <van-image :src="item.image" width="80" height="80" round fit="cover" />
                <div class="item-info">
                  <p class="item-name">{{ item.name }}</p>
                  <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
                  <p class="item-qty">x{{ item.quantity }}</p>
                </div>
              </div>
            </div>
            <div class="order-footer">
              <span class="total-price">合计: <strong>¥{{ order.totalPrice.toFixed(2) }}</strong></span>
              <div class="order-actions">
                <van-button size="small" type="primary" @click="confirmReceipt(order.id)">确认收货</van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-if="!orderStore.shippedOrders.length" description="暂无待收货订单" />
      </van-tab>
      <van-tab title="已完成" name="completed">
        <div class="order-list">
          <div v-for="order in orderStore.completedOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-no">订单号: {{ order.orderNo }}</span>
              <span class="order-status completed">已完成</span>
            </div>
            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <van-image :src="item.image" width="80" height="80" round fit="cover" />
                <div class="item-info">
                  <p class="item-name">{{ item.name }}</p>
                  <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
                  <p class="item-qty">x{{ item.quantity }}</p>
                </div>
              </div>
            </div>
            <div class="order-footer">
              <span class="total-price">合计: <strong>¥{{ order.totalPrice.toFixed(2) }}</strong></span>
              <div class="order-actions">
                <van-button size="small" plain>去评价</van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-if="!orderStore.completedOrders.length" description="暂无已完成订单" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { showToast } from 'vant'
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import NavBar from '@/components/NavBar.vue'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()

const activeTab = ref('all')

const allOrders = computed(() => orderStore.orders)

function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: '待付款',
    paid: '待发货',
    shipped: '待收货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

function payOrder(orderId: number) {
  showToast('支付成功')
  orderStore.payOrder(orderId)
}

function shipOrder(orderId: number) {
  showToast('已发货')
  orderStore.shipOrder(orderId)
}

function cancelOrder(orderId: number) {
  orderStore.cancelOrder(orderId)
  showToast('订单已取消')
}

function confirmReceipt(orderId: number) {
  orderStore.completeOrder(orderId)
  showToast('已确认收货')
}

function goDetail(orderId: number) {
  showToast('订单详情开发中')
}

function goBack() {
  router.back()
}

onMounted(() => {
  orderStore.loadOrders()
  const status = route.query.status as string
  if (status) {
    if (status === 'waitPay') activeTab.value = 'pending'
    else if (status === 'waitReceive') activeTab.value = 'shipped'
    else if (status === 'waitComment') activeTab.value = 'completed'
  }
})
</script>

<style scoped>
.orders-page {
  background: #f7f8fa;
  min-height: 100vh;
}

.order-tabs {
  margin-top: 46px;
}

.order-list {
  padding: 12px;
}

.order-card {
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f5f5f5;
}

.order-no {
  font-size: 13px;
  color: #999;
}

.order-status {
  font-size: 13px;
  font-weight: 500;
}

.order-status.pending {
  color: #ee0a24;
}

.order-status.paid {
  color: #ff9500;
}

.order-status.shipped {
  color: #07c160;
}

.order-status.completed {
  color: #666;
}

.order-status.cancelled {
  color: #999;
}

.order-items {
  padding: 12px 16px;
}

.order-item {
  display: flex;
  gap: 12px;
  padding: 8px 0;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-name {
  font-size: 14px;
  color: #333;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-price {
  font-size: 14px;
  color: #ee0a24;
  font-weight: 600;
  margin: 0;
}

.item-qty {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fafafa;
}

.total-price {
  font-size: 14px;
  color: #333;
}

.total-price strong {
  color: #ee0a24;
  font-size: 16px;
}

.order-actions {
  display: flex;
  gap: 8px;
}
</style>
