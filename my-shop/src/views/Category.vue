<template>
  <div class="category-page">
    <NavBar title="分类" :fixed="true" />

    <!-- 搜索框 -->
    <div class="search-box">
      <input
        type="text"
        v-model="searchKeyword"
        class="search-input"
        :placeholder="route.query.keyword ? '继续搜索...' : '搜索商品'"
        @keyup.enter="handleSearch"
      />
      <van-icon name="search" size="18" color="#999" class="search-icon" />
      <van-icon
        v-if="searchKeyword"
        name="cross"
        size="18"
        color="#999"
        class="clear-icon"
        @click="clearSearch"
      />
    </div>

    <div class="category-content">
      <!-- 搜索结果页面 -->
      <div v-if="searchKeyword || route.query.keyword" class="search-result-page">
        <div v-if="searchResults.length" class="search-result">
          <div class="result-header">
            <span class="result-count">找到 {{ searchResults.length }} 件商品</span>
          </div>
          <div class="search-product-grid">
            <div
              v-for="p in searchResults"
              :key="p.id"
              class="search-product-item"
              @click="goProduct(p.id)"
            >
              <img :src="p.image" class="product-img" />
              <div class="product-info">
                <div class="product-name">{{ p.name }}</div>
                <div class="product-price">¥{{ p.price.toFixed(2) }}</div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-result">
          <van-empty description="没有找到相关商品" />
        </div>
      </div>

      <!-- 正常分类页面 -->
      <template v-else>
        <!-- 左侧分类菜单 -->
        <div class="sidebar">
          <ul class="sidebar-list">
            <li
              v-for="(item, index) in categoryProducts"
              :key="item.category.id"
              class="sidebar-item"
              :class="{ active: activeIndex === index }"
              @click="onMenuClick(index)"
            >
              <span class="item-text">{{ item.category.name }}</span>
              <span v-if="activeIndex === index" class="active-indicator"></span>
            </li>
          </ul>
        </div>

        <!-- 右侧商品列表 -->
        <div class="main" ref="mainRef">
          <div class="scroll-inner" ref="scrollInnerRef">
            <div
              v-for="(section, index) in categoryProducts"
              :key="section.category.id"
              :id="`cat-section-${index}`"
              class="category-section"
            >
              <!-- 分类标题 -->
              <div class="section-header">
                <div class="section-title">{{ section.category.name }}</div>
              </div>

              <!-- 充值中心入口卡片 -->
              <div v-if="section.category.name === '充值中心'" class="quick-entry-card" @click="goQuickEntry('recharge')">
                <div class="quick-entry-content">
                  <div class="quick-entry-icon">💰</div>
                  <div class="quick-entry-text">
                    <div class="quick-entry-title">充值中心</div>
                    <div class="quick-entry-desc">安全便捷，随时充值</div>
                  </div>
                </div>
              </div>

              <!-- 签到中心入口卡片 -->
              <div v-if="section.category.name === '签到中心'" class="quick-entry-card" @click="goQuickEntry('checkin')">
                <div class="quick-entry-content">
                  <div class="quick-entry-icon">📅</div>
                  <div class="quick-entry-text">
                    <div class="quick-entry-title">签到中心</div>
                    <div class="quick-entry-desc">每日签到，领取积分</div>
                  </div>
                </div>
              </div>

              <!-- 二级分类标签 -->
              <div class="sub-cats" v-if="section.category.children?.length">
                <div
                  v-for="child in section.category.children"
                  :key="child.id"
                  class="sub-tag"
                  @click="selectSub(child.id)"
                >
                  {{ child.name }}
                </div>
              </div>

              <!-- 商品网格 -->
              <div class="product-grid" v-if="section.products.length">
                <div
                  v-for="p in section.products"
                  :key="p.id"
                  class="product-item"
                  @click="goProduct(p.id)"
                >
                  <img :src="p.image" class="product-img" />
                  <div class="product-info">
                    <div class="product-name">{{ p.name }}</div>
                    <div class="product-price">¥{{ p.price.toFixed(2) }}</div>
                  </div>
                </div>
              </div>

              <!-- 空状态 -->
              <div v-if="!section.products.length && section.category.name !== '充值中心' && section.category.name !== '签到中心'" class="empty-tip">暂无商品</div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BScroll from '@better-scroll/core'
import ObserveDOM from '@better-scroll/observe-dom'
import { getCategoryProducts } from '@/api/category'
import { useAuthGuard } from '@/utils/authGuard'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'

BScroll.use(ObserveDOM)

const router = useRouter()
const route = useRoute()
const { checkLogin } = useAuthGuard()
const categoryProducts = ref<any[]>([])
const activeIndex = ref(0)
const mainRef = ref<HTMLElement | null>(null)
const scrollInnerRef = ref<HTMLElement | null>(null)
const searchKeyword = ref('')
const searchResults = ref<any[]>([])
let bs: BScroll | null = null

function goProduct(id: number) {
  router.push(`/product/${id}`)
}

async function goQuickEntry(type: string) {
  if (await checkLogin()) {
    if (type === 'recharge') {
      router.push('/recharge')
    } else if (type === 'checkin') {
      router.push('/checkin')
    }
  }
}

function selectSub(childId: number) {
  console.log('select sub category:', childId)
}

function handleSearch() {
  if (!searchKeyword.value.trim()) {
    return
  }
  searchProducts(searchKeyword.value.trim())
}

function clearSearch() {
  searchKeyword.value = ''
  searchResults.value = []
}

function searchProducts(keyword: string) {
  const allProducts: any[] = []
  categoryProducts.value.forEach(section => {
    if (section.products) {
      allProducts.push(...section.products)
    }
  })
  searchResults.value = allProducts.filter(p => 
    p.name.toLowerCase().includes(keyword.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(keyword.toLowerCase()))
  )
}

function onMenuClick(index: number) {
  activeIndex.value = index
  if (!bs) return
  const target = document.getElementById(`cat-section-${index}`)
  if (target) {
    bs.scrollToElement(target, 300)
  }
}

function onScroll(pos: { y: number }) {
  const scrollY = Math.abs(pos.y)
  const sections = document.querySelectorAll('.category-section')
  let foundIndex = 0
  sections.forEach((section: any, i) => {
    if (scrollY >= section.offsetTop - 10) {
      foundIndex = i
    }
  })
  activeIndex.value = foundIndex
}

onMounted(async () => {
  categoryProducts.value = await getCategoryProducts()

  const urlKeyword = route.query.keyword as string
  if (urlKeyword) {
    searchKeyword.value = urlKeyword
    searchProducts(urlKeyword)
  }

  await nextTick()
  if (mainRef.value && !searchKeyword.value && !route.query.keyword) {
    bs = new BScroll(mainRef.value, {
      scrollY: true,
      probeType: 3,
      click: true,
      observeDOM: true,
      bounce: { top: false, bottom: true }
    })
    bs.on('scroll', onScroll)
  }
})

onBeforeUnmount(() => {
  if (bs) {
    bs.destroy()
    bs = null
  }
})
</script>

<style scoped>
.category-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f7f8fa;
}

.category-content {
  flex: 1;
  display: flex;
  overflow: hidden;
  margin-top: 46px;
}

/* 搜索框 */
.search-box {
  position: fixed;
  top: 46px;
  left: 0;
  right: 0;
  padding: 10px 12px;
  background: #fff;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.search-input {
  width: 100%;
  height: 36px;
  padding: 0 40px;
  border: 1px solid #eee;
  border-radius: 18px;
  font-size: 14px;
  background: #f7f8fa;
  box-sizing: border-box;
}

.search-icon {
  position: absolute;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
}

.clear-icon {
  position: absolute;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
}

/* 搜索结果页面 */
.search-result-page {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}

.result-header {
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.result-count {
  font-size: 14px;
  color: #666;
}

.search-product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}

.search-product-item {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.search-product-item .product-img {
  height: 140px;
}

.search-product-item .product-info {
  padding: 8px;
}

.search-product-item .product-name {
  font-size: 13px;
  margin-bottom: 4px;
}

.empty-result {
  padding: 40px 0;
}

/* 左侧菜单 */
.sidebar {
  width: 80px;
  flex-shrink: 0;
  background: #f5f5f5;
  overflow-y: auto;
}

.sidebar-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-item {
  position: relative;
  padding: 16px 6px;
  font-size: 12px;
  color: #666;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.sidebar-item.active {
  color: #ee0a24;
  background: #fff;
  font-weight: 500;
}

.item-text {
  display: block;
}

.active-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 20px;
  background: #ee0a24;
}

/* 右侧滚动区 */
.main {
  flex: 1;
  overflow: hidden;
  background: #fff;
}

.scroll-inner {
  padding: 12px;
}

/* 分类区块 */
.category-section {
  margin-bottom: 20px;
}

.section-header {
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* 二级分类标签 */
.sub-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.sub-tag {
  padding: 4px 12px;
  background: #f5f5f5;
  border-radius: 12px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
}

.sub-tag:active {
  background: #eee;
}

/* 快捷入口卡片 */
.quick-entry-card {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.quick-entry-card:active {
  transform: scale(0.98);
}

.quick-entry-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.quick-entry-icon {
  font-size: 36px;
}

.quick-entry-text {
  color: #fff;
}

.quick-entry-title {
  font-size: 16px;
  font-weight: 600;
}

.quick-entry-desc {
  font-size: 12px;
  opacity: 0.8;
  margin-top: 4px;
}

/* 商品网格 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.product-item {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 6px;
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 80px;
  object-fit: cover;
}

.product-info {
  padding: 4px;
}

.product-name {
  font-size: 11px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price {
  font-size: 12px;
  color: #ee0a24;
  font-weight: 500;
  margin-top: 2px;
}

.empty-tip {
  text-align: center;
  color: #999;
  font-size: 12px;
  padding: 20px;
}
</style>
