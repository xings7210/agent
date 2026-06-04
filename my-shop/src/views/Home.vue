<template>
  <div class="home-page">
    <!-- 顶部背景 -->
    <div class="top-bg"></div>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <div class="search-container">
        <van-icon name="search" size="18" color="#999" class="search-icon" />
        <input
          type="text"
          v-model="keyword"
          class="search-input"
          placeholder="搜索商品"
          @keyup.enter="onSearch"
        />
        <van-icon
          v-if="keyword"
          name="cross"
          size="16"
          color="#999"
          class="clear-icon"
          @click="clearSearch"
        />
      </div>
    </div>

    <!-- 轮播图 -->
    <div class="banner-section">
      <van-swipe
        v-if="productStore.banners.length"
        :autoplay="4000"
        :vertical="false"
        :show-indicators="true"
        indicator-color="rgba(255,255,255,0.5)"
        indicator-active-color="#fff"
        :loop="true"
      >
        <van-swipe-item v-for="item in productStore.banners" :key="item.id" @click="goBannerProduct(item)">
          <img :src="item.image" class="banner-image" />
          <div class="banner-overlay"></div>
          <div class="banner-tag" v-if="item.tag">{{ item.tag }}</div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 功能按钮区 -->
    <div class="category-section">
      <div class="category-grid">
        <div
          v-for="(cat, index) in productStore.categories"
          :key="cat.id"
          class="category-item"
          @click.stop="goCategory(cat.name, index)"
        >
          <div class="category-icon-wrapper">
            <span class="emoji-icon">{{ getCategoryEmoji(index) }}</span>
          </div>
          <span class="category-name">{{ cat.name }}</span>
        </div>
      </div>
    </div>

    <!-- 今日专场 -->
    <div class="section">
      <div class="section-header">
        <div class="section-title-wrapper">
          <span class="section-icon">🔥</span>
          <span class="section-title">今日专场</span>
        </div>
        <span class="section-more">查看所有 ›</span>
      </div>
      <div class="product-row">
        <div
          v-for="p in todayProducts"
          :key="p.id"
          class="product-card"
          @click="goProduct(p.id)"
        >
          <div class="product-image-wrapper">
            <img :src="p.image" class="product-img" />
            <div class="product-tag" v-if="p.tag">{{ p.tag }}</div>
          </div>
          <div class="product-info">
            <div class="product-title">{{ p.name }}</div>
            <div class="product-desc">{{ p.description }}</div>
            <div class="product-price-row">
              <span class="product-price">¥{{ p.price.toFixed(2) }}</span>
              <span class="product-original-price" v-if="p.originalPrice">¥{{ p.originalPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 热门推荐 -->
    <div class="section">
      <div class="section-header">
        <div class="section-title-wrapper">
          <span class="section-icon">⭐</span>
          <span class="section-title">热门推荐</span>
        </div>
        <span class="section-more">查看所有 ›</span>
      </div>
      <div class="product-row">
        <div
          v-for="p in hotProducts"
          :key="p.id"
          class="product-card"
          @click="goProduct(p.id)"
        >
          <div class="product-image-wrapper">
            <img :src="p.image" class="product-img" />
            <div class="product-tag" v-if="p.tag">{{ p.tag }}</div>
          </div>
          <div class="product-info">
            <div class="product-title">{{ p.name }}</div>
            <div class="product-desc">{{ p.description }}</div>
            <div class="product-price-row">
              <span class="product-price">¥{{ p.price.toFixed(2) }}</span>
              <span class="product-original-price" v-if="p.originalPrice">¥{{ p.originalPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 猜你喜欢 -->
    <div class="section">
      <div class="section-header">
        <div class="section-title-wrapper">
          <span class="section-icon">💝</span>
          <span class="section-title">猜你喜欢</span>
        </div>
        <span class="section-more">换一批 ›</span>
      </div>
      <div class="product-row">
        <div
          v-for="p in recommendProducts"
          :key="p.id"
          class="product-card"
          @click="goProduct(p.id)"
        >
          <div class="product-image-wrapper">
            <img :src="p.image" class="product-img" />
            <div class="product-tag" v-if="p.tag">{{ p.tag }}</div>
          </div>
          <div class="product-info">
            <div class="product-title">{{ p.name }}</div>
            <div class="product-desc">{{ p.description }}</div>
            <div class="product-price-row">
              <span class="product-price">¥{{ p.price.toFixed(2) }}</span>
              <span class="product-original-price" v-if="p.originalPrice">¥{{ p.originalPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useProductStore } from '@/stores/product'
import { useAuthGuard } from '@/utils/authGuard'
import TabBar from '@/components/TabBar.vue'

const router = useRouter()
const productStore = useProductStore()
const { checkLogin } = useAuthGuard()
const keyword = ref('')
const todayProducts = ref<any[]>([])
const hotProducts = ref<any[]>([])
const recommendProducts = ref<any[]>([])

const categoryEmojis = [
  '🔥',  // 今日爆款
  '📤',  // 好物分享
  '⭐',  // 推荐购买
  '💬',  // 购物心得
  '❤️',  // 值得购买
  '🎫',  // 每日优惠
  '💰',  // 充值中心
  '📅'   // 签到中心
]

function getCategoryEmoji(index: number) {
  return categoryEmojis[index] || '🛒'
}

function onSearch() {
  if (!keyword.value.trim()) {
    showToast('请输入搜索关键词')
    return
  }
  router.push({ path: '/category', query: { keyword: keyword.value.trim() } })
}

function clearSearch() {
  keyword.value = ''
}

function goProduct(id: number) {
  router.push(`/product/${id}`)
}

function goBannerProduct(item: any) {
  if (item.productId) {
    router.push(`/product/${item.productId}`)
  }
}

async function goCategory(name: string, index: number) {
  if (name === '充值中心') {
    if (await checkLogin()) {
      router.push('/recharge')
    }
  } else if (name === '签到中心') {
    if (await checkLogin()) {
      router.push('/checkin')
    }
  } else {
    router.push('/category')
  }
}

async function initData() {
  await Promise.all([
    productStore.fetchBanners(),
    productStore.fetchCategories(),
    productStore.fetchProducts({ page: 1 })
  ])
  todayProducts.value = productStore.products.slice(0, 3)
  hotProducts.value = productStore.products.slice(3, 6)
  recommendProducts.value = productStore.products.slice(6, 9)
}

initData()
</script>

<style scoped>
.home-page {
  background: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 60px;
  position: relative;
}

/* 顶部背景渐变 */
.top-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 220px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 50%, #ff8c42 100%);
  border-radius: 0 0 32px 32px;
  z-index: 0;
}

/* 搜索栏 */
.search-bar {
  position: relative;
  z-index: 1;
  padding: 16px 16px 12px;
}

.search-container {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 20px;
  padding: 0 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.search-icon {
  margin-right: 12px;
}

.search-input {
  flex: 1;
  height: 40px;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
}

.clear-icon {
  margin-left: 8px;
  cursor: pointer;
  padding: 4px;
}

/* 轮播图 */
.banner-section {
  position: relative;
  z-index: 1;
  padding: 0 16px;
  margin-bottom: 16px;
}

.banner-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 16px;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 180px;
  background: linear-gradient(180deg, transparent 60%, rgba(0, 0, 0, 0.3) 100%);
  border-radius: 16px;
  pointer-events: none;
}

.banner-tag {
  position: absolute;
  top: 12px;
  left: 28px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 12px;
  font-weight: 500;
}

/* 功能按钮区 */
.category-section {
  position: relative;
  z-index: 1;
  padding: 0 16px 16px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  background: #fff;
  border-radius: 16px;
  padding: 20px 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.2s;
}

.category-item:active {
  transform: scale(0.95);
}

.category-icon-wrapper {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(238, 10, 36, 0.3);
}

.emoji-icon {
  font-size: 28px;
}

.category-name {
  font-size: 12px;
  color: #333;
  text-align: center;
  max-width: 72px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 通用区块 */
.section {
  padding: 0 16px 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-icon {
  font-size: 18px;
}

.section-title {
  font-size: 17px;
  font-weight: 600;
  color: #1a1a1a;
}

.section-more {
  font-size: 13px;
  color: #999;
}

/* 商品行 */
.product-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:active {
  transform: scale(0.98);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%;
}

.product-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-tag {
  position: absolute;
  top: 6px;
  left: 6px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 4px;
}

.product-info {
  padding: 10px 8px;
}

.product-title {
  font-size: 12px;
  color: #333;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 4px;
}

.product-desc {
  font-size: 10px;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 6px;
}

.product-price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.product-price {
  font-size: 15px;
  color: #ee0a24;
  font-weight: 600;
}

.product-original-price {
  font-size: 11px;
  color: #bbb;
  text-decoration: line-through;
}
</style>
