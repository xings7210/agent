<template>
  <div class="tab-bar">
    <div
      v-for="tab in tabs"
      :key="tab.name"
      class="tab-bar-item"
      :class="{ active: active === tab.name }"
      :style="{ color: active === tab.name ? tab.color : '#999' }"
      @click="switchTab(tab.name)"
    >
      <van-icon :name="tab.icon" size="22" />
      <span class="tab-label">{{ tab.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { name: 'home', label: '首页', icon: 'home-o', color: '#ee0a24', path: '/' },
  { name: 'category', label: '分类', icon: 'apps-o', color: '#1989fa', path: '/category' },
  { name: 'cart', label: '购物车', icon: 'shopping-cart-o', color: '#ff976a', path: '/cart' },
  { name: 'message', label: '消息', icon: 'friends-o', color: '#07c160', path: '/message' },
  { name: 'my', label: '我的', icon: 'user-o', color: '#7c4dff', path: '/my' },
]

const routeToTab: Record<string, string> = {
  Home: 'home',
  Category: 'category',
  Cart: 'cart',
  Message: 'message',
  My: 'my',
}

const active = ref('home')

function switchTab(name: string) {
  if (active.value === name) return
  const tab = tabs.find(t => t.name === name)
  if (tab) {
    active.value = name
    router.push(tab.path)
  }
}

// 外部路由变化（浏览器后退、从详情页返回等）→ 同步标签
watch(() => route.name, (name) => {
  if (name && routeToTab[name as string]) {
    const tab = routeToTab[name as string]
    if (active.value !== tab) {
      active.value = tab
    }
  }
}, { immediate: true })
</script>

<style scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: #fff;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 999;
}

.tab-bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  padding: 4px 0;
}

.tab-bar-item.active {
  font-weight: 700;
}

.tab-label {
  font-size: 11px;
  line-height: 1;
}
</style>
