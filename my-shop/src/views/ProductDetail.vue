<template>
  <div class="detail-page">
    <!-- 顶部导航 -->
    <van-nav-bar
      left-arrow
      fixed
      placeholder
      background="#fff"
      @click-left="goBack"
    >
      <template #title>
        <span class="nav-title">商品详情</span>
      </template>
      <template #right>
        <van-icon name="share-o" size="20" />
      </template>
    </van-nav-bar>

    <template v-if="productStore.currentProduct">
      <!-- 图片轮播 -->
      <div class="swipe-wrapper">
        <van-swipe :autoplay="3000" indicator-color="rgba(255,255,255,0.8)" class="swipe" @change="currentImageIndex = $event">
          <van-swipe-item v-for="(img, i) in productImages" :key="i">
            <img :src="img" class="swipe-img" />
          </van-swipe-item>
        </van-swipe>
        <div class="swipe-indicator">{{ currentImageIndex + 1 }}/{{ productImages.length }}</div>
      </div>

      <!-- 商品价格信息 -->
      <div class="info-card">
        <div class="price-area">
          <span class="price-symbol">¥</span>
          <span class="price">{{ productStore.currentProduct.price.toFixed(2) }}</span>
          <span v-if="productStore.currentProduct.originPrice" class="origin-price">
            ¥{{ productStore.currentProduct.originPrice.toFixed(2) }}
          </span>
        </div>
        <h1 class="title">{{ productStore.currentProduct.name }}</h1>
        <div class="meta-info">
          <span class="meta-item">运费：免运费</span>
          <span class="meta-item">库存：{{ productStore.currentProduct.stock }}件</span>
        </div>
      </div>

      <!-- 服务保障 -->
      <div class="service-card">
        <div class="service-item">
          <van-icon name="truck" size="18" color="#1989fa" />
          <span>48小时内发货</span>
        </div>
        <div class="service-item">
          <van-icon name="shield-o" size="18" color="#07c160" />
          <span>正品保证</span>
        </div>
        <div class="service-item">
          <van-icon name="refresh" size="18" color="#ff976a" />
          <span>7天无理由退换</span>
        </div>
        <div class="service-item">
          <van-icon name="credit-card" size="18" color="#ee0a24" />
          <span>假一赔十</span>
        </div>
      </div>

      <!-- 商品参数 -->
      <div class="params-card">
        <div class="card-header">
          <van-icon name="info-o" size="16" />
          <span>商品参数</span>
        </div>
        <div class="params-content">
          <div class="param-row">
            <span class="param-label">品牌</span>
            <span class="param-value">微商城精选</span>
          </div>
          <div class="param-row">
            <span class="param-label">价格</span>
            <span class="param-value">¥{{ productStore.currentProduct.price.toFixed(2) }}</span>
          </div>
          <div class="param-row">
            <span class="param-label">销量</span>
            <span class="param-value">{{ productStore.currentProduct.sales }}</span>
          </div>
        </div>
      </div>

      <!-- 宝贝详情 -->
      <div class="detail-card">
        <div class="card-header">
          <van-icon name="file-text" size="16" />
          <span>宝贝详情</span>
        </div>
        <div class="detail-content">
          <div class="detail-desc">{{ productStore.currentProduct.description }}</div>
          <div v-if="productStore.currentProduct.images?.length" class="detail-images">
            <img
              v-for="(img, i) in productStore.currentProduct.images"
              :key="i"
              :src="img"
              class="detail-img"
            />
          </div>
        </div>
      </div>
    </template>

    <van-skeleton v-else :row="12" />

    <!-- 底部操作栏 -->
    <div class="bottom-bar">
      <div class="bar-left">
        <div class="bar-item" @click="goChat">
          <van-icon name="chat-o" size="20" />
          <span>客服</span>
        </div>
        <div class="bar-item" @click="goCart">
          <van-icon name="cart-o" size="20" />
          <span>购物车</span>
          <van-badge v-if="cartStore.totalCount > 0" :content="cartStore.totalCount" class="cart-badge" />
        </div>
      </div>
      <div class="bar-right">
        <button class="btn-cart" @click="addToCart">加入购物车</button>
        <button class="btn-buy" @click="buyNow">立即购买</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useProductStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useAuthGuard } from '@/utils/authGuard'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const { checkLogin } = useAuthGuard()
const currentImageIndex = ref(0)

const productImages = computed(() => {
  const p = productStore.currentProduct
  if (!p) return []
  return p.images || [p.image]
})

function goBack() {
  router.back()
}

function goChat() {
  showToast('客服功能开发中')
}

function goCart() {
  if (!checkLogin()) return
  router.push('/cart')
}

async function addToCart() {
  if (!checkLogin()) return
  const id = Number(route.params.id)
  await cartStore.add(id)
  showToast('已加入购物车')
}

function buyNow() {
  if (!checkLogin()) return
  const product = productStore.currentProduct
  if (!product) {
    showToast('商品信息加载中，请稍后')
    return
  }
  const orderItems = [{
    id: Date.now(),
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity: 1,
    image: product.image
  }]
  orderStore.createOrder(orderItems)
  showToast('订单已创建')
  router.push({ path: '/orders', query: { status: 'waitPay' } })
}

onMounted(() => {
  productStore.fetchProductDetail(Number(route.params.id))
})
</script>

<style scoped>
.detail-page {
  background: #f7f8fa;
  padding-bottom: 60px;
  min-height: 100vh;
}
.nav-title {
  color: #333;
  font-size: 16px;
  font-weight: 500;
}

/* 轮播图 */
.swipe-wrapper {
  position: relative;
}
.swipe {
  width: 100%;
  position: relative;
}
.swipe-img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}
.swipe-indicator {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0,0,0,0.5);
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 10px;
}

/* 价格信息 */
.info-card {
  background: #fff;
  padding: 16px;
  margin-bottom: 8px;
}
.price-area {
  margin-bottom: 10px;
}
.price-symbol {
  color: #ee0a24;
  font-size: 20px;
  font-weight: 700;
}
.price {
  color: #ee0a24;
  font-size: 32px;
  font-weight: 700;
}
.origin-price {
  color: #999;
  font-size: 14px;
  text-decoration: line-through;
  margin-left: 10px;
}
.title {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 10px;
  color: #333;
}
.meta-info {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #999;
}
.meta-item {
  padding: 4px 0;
}

/* 服务保障 */
.service-card {
  background: #fff;
  margin-bottom: 8px;
  display: flex;
  padding: 12px 16px;
  justify-content: space-around;
}
.service-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #666;
}

/* 商品参数 */
.params-card {
  background: #fff;
  margin-bottom: 8px;
}
.card-header {
  font-size: 15px;
  font-weight: 600;
  padding: 14px 16px;
  border-bottom: 1px solid #f5f5f5;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
}
.params-content {
  padding: 10px 16px;
}
.param-row {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}
.param-row:last-child {
  border-bottom: none;
}
.param-label {
  width: 70px;
  font-size: 13px;
  color: #999;
}
.param-value {
  flex: 1;
  font-size: 13px;
  color: #333;
}

/* 宝贝详情 */
.detail-card {
  background: #fff;
}
.detail-content {
  padding: 16px;
}
.detail-desc {
  font-size: 13px;
  line-height: 1.8;
  color: #666;
  margin-bottom: 16px;
}
.detail-images {
  display: flex;
  flex-direction: column;
}
.detail-img {
  width: 100%;
  display: block;
  margin-bottom: 8px;
}
.detail-img:last-child {
  margin-bottom: 0;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 55px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
  z-index: 100;
}
.bar-left {
  display: flex;
  width: 100px;
}
.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  color: #666;
  font-size: 11px;
}
.cart-badge {
  position: absolute;
  top: -2px;
  right: -4px;
}
.bar-right {
  flex: 1;
  display: flex;
  gap: 8px;
  margin-left: 10px;
}
.btn-cart {
  flex: 1;
  height: 40px;
  background: #ff976a;
  border: none;
  border-radius: 20px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}
.btn-buy {
  flex: 1;
  height: 40px;
  background: #ee0a24;
  border: none;
  border-radius: 20px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}
</style>
