<template>
  <div class="my-page">
    <!-- 用户头部 -->
    <div class="user-header">
      <div class="user-header__bg" />
      <div class="user-header__info">
        <!-- 头像 -->
        <van-image
          :src="userStore.avatar || defaultAvatar"
          width="70"
          height="70"
          round
          fit="cover"
          class="avatar"
        />

        <!-- 未登录 -->
        <template v-if="!userStore.isLoggedIn">
          <div class="user-info">
            <div class="auth-links">
              <span class="auth-link" @click="handleLogin">登录</span>
              <span class="auth-divider">|</span>
              <span class="auth-link" @click="handleRegister">注册</span>
            </div>
            <p class="user-tip">登录享更多权益</p>
          </div>
        </template>

        <!-- 已登录 -->
        <template v-else>
          <div class="user-info">
            <p class="user-name">{{ userStore.nickname }}</p>
            <p class="user-id">ID: 10001</p>
            <span class="logout-link" @click="handleLogout">退出</span>
          </div>
        </template>
      </div>
    </div>

    <!-- 订单状态 -->
    <div class="order-status">
      <div class="status-item" @click="goPage('orders', 'waitPay')">
        <div class="status-icon-wrapper">
          <van-icon name="balance-o" size="24" />
          <van-badge v-if="pendingCount > 0" :content="pendingCount" class="status-badge" />
        </div>
        <span class="status-text">待付款</span>
      </div>
      <div class="status-item" @click="goPage('orders', 'waitShip')">
        <div class="status-icon-wrapper">
          <van-icon name="bag-o" size="24" />
          <van-badge v-if="paidCount > 0" :content="paidCount" class="status-badge" />
        </div>
        <span class="status-text">待发货</span>
      </div>
      <div class="status-item" @click="goPage('orders', 'waitReceive')">
        <div class="status-icon-wrapper">
          <van-icon name="logistics" size="24" />
          <van-badge v-if="shippedCount > 0" :content="shippedCount" class="status-badge" />
        </div>
        <span class="status-text">待收货</span>
      </div>
      <div class="status-item" @click="goPage('orders', 'waitComment')">
        <div class="status-icon-wrapper">
          <van-icon name="comment-o" size="24" />
          <van-badge v-if="completedCount > 0" :content="completedCount" class="status-badge" />
        </div>
        <span class="status-text">待评价</span>
      </div>
      <div class="status-item" @click="goPage('orders', 'afterSale')">
        <div class="status-icon-wrapper">
          <van-icon name="after-sale" size="24" />
          <van-badge v-if="afterSaleCount > 0" :content="afterSaleCount" class="status-badge" />
        </div>
        <span class="status-text">退货/售后</span>
      </div>
    </div>

    <!-- 功能菜单 -->
    <div class="menu-card">
      <div class="menu-item" @click="goPage('orders')">
        <van-icon name="orders-o" size="20" />
        <span class="menu-text">全部订单</span>
        <van-icon name="arrow" size="14" class="arrow-icon" />
      </div>
      <div class="menu-item" @click="goPage('points')">
        <van-icon name="gold-coin-o" size="20" />
        <span class="menu-text">我的积分</span>
        <van-icon name="arrow" size="14" class="arrow-icon" />
      </div>
      <div class="menu-item" @click="goPage('coupons')">
        <van-icon name="coupon-o" size="20" />
        <span class="menu-text">我的优惠券</span>
        <van-icon name="arrow" size="14" class="arrow-icon" />
      </div>
      <div class="menu-item" @click="goPage('redpacket')">
        <van-icon name="gift-o" size="20" />
        <span class="menu-text">我的红包</span>
        <van-icon name="arrow" size="14" class="arrow-icon" />
      </div>
      <div class="menu-item" @click="goPage('settings')">
        <van-icon name="setting-o" size="20" />
        <span class="menu-text">设置</span>
        <van-icon name="arrow" size="14" class="arrow-icon" />
      </div>
    </div>

    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { showToast, showDialog } from 'vant'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useOrderStore } from '@/stores/order'
import { useAuthGuard } from '@/utils/authGuard'
import TabBar from '@/components/TabBar.vue'

const router = useRouter()
const userStore = useUserStore()
const orderStore = useOrderStore()
const { checkLogin } = useAuthGuard()
const defaultAvatar = 'https://img.yzcdn.cn/vant/cat.jpeg'

const pendingCount = computed(() => orderStore.pendingOrders.length)
const paidCount = computed(() => orderStore.paidOrders.length)
const shippedCount = computed(() => orderStore.shippedOrders.length)
const completedCount = computed(() => orderStore.completedOrders.length)
const afterSaleCount = computed(() => 0)

function handleLogin() {
  router.push('/login')
}

function handleRegister() {
  router.push('/register')
}

function handleLogout() {
  showDialog({
    title: '退出登录',
    message: '确定要退出登录吗？',
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    userStore.logout()
    showToast('已退出登录')
  }).catch(() => {})
}

async function goPage(name: string, status?: string) {
  const routes: Record<string, string> = {
    'orders': '/orders',
    'points': '/points',
    'coupons': '/coupons',
    'redpacket': '/redpackets',
    'settings': '/settings'
  }

  const path = routes[name]
  if (path) {
    if (await checkLogin()) {
      if (status) {
        router.push({ path, query: { status } })
      } else {
        router.push(path)
      }
    }
  } else {
    showToast('页面开发中')
  }
}

onMounted(() => {
  userStore.fetchUserInfo()
  orderStore.loadOrders()
})
</script>

<style scoped>
.my-page {
  background: #f5f6f8;
  min-height: 100vh;
  padding-bottom: 60px;
}

/* 用户头部 */
.user-header {
  position: relative;
  padding-bottom: 20px;
}

.user-header__bg {
  height: 160px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  border-radius: 0 0 24px 24px;
}

.user-header__info {
  position: absolute;
  bottom: 10px;
  left: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  border: 3px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 4px 12px rgba(238, 10, 36, 0.3);
}

.user-info {
  flex: 1;
}

/* 未登录状态 */
.auth-links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.auth-link {
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  transition: background 0.2s;
}

.auth-link:active {
  background: rgba(255, 255, 255, 0.3);
}

.auth-divider {
  color: #fff;
  opacity: 0.5;
}

.user-tip {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  margin: 8px 0 0;
}

/* 已登录状态 */
.user-name {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.user-id {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  margin: 4px 0;
}

.logout-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  cursor: pointer;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  transition: background 0.2s;
}

.logout-link:active {
  background: rgba(255, 255, 255, 0.25);
}

/* 订单状态 */
.order-status {
  display: flex;
  justify-content: space-around;
  background: #fff;
  margin: 12px;
  padding: 20px 0;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.status-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #666;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 8px;
  transition: background 0.2s;
}

.status-item:active {
  background: #f8f9fa;
}

.status-icon-wrapper {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fff5f6 0%, #ffeef0 100%);
  border-radius: 12px;
  color: #ee0a24;
  position: relative;
}

.status-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  font-size: 10px;
}

.status-text {
  font-size: 12px;
  color: #666;
}

/* 功能菜单 */
.menu-card {
  background: #fff;
  margin: 12px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f5f6f8;
  cursor: pointer;
  transition: background 0.2s;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background: #f8f9fa;
}

.menu-item :deep(.van-icon) {
  color: #666;
}

.menu-text {
  flex: 1;
  font-size: 14px;
  color: #333;
  margin-left: 12px;
  font-weight: 500;
}

.arrow-icon {
  color: #ccc;
}
</style>