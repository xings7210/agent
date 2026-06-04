import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserInfo, getMessages } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const info = ref<any>(null)
  const messages = ref<any[]>([])
  const loading = ref(false)
  const isLoggedIn = ref(false)

  const nickname = computed(() => info.value?.nickname || '未登录')
  const avatar = computed(() => info.value?.avatar || '')

  async function fetchUserInfo() {
    loading.value = true
    try {
      info.value = await getUserInfo()
      // 读取本地登录状态
      isLoggedIn.value = localStorage.getItem('user-logged-in') === 'true'
      if (isLoggedIn.value && info.value) {
        info.value.nickname = localStorage.getItem('user-nickname') || info.value.nickname
        info.value.phone = localStorage.getItem('user-phone') || info.value.phone
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchMessages() {
    try {
      messages.value = await getMessages()
    } catch { /* ignore */ }
  }

  function login() {
    isLoggedIn.value = true
    localStorage.setItem('user-logged-in', 'true')
    if (info.value) {
      localStorage.setItem('user-nickname', info.value.nickname)
      localStorage.setItem('user-phone', info.value.phone)
    }
  }

  function logout() {
    isLoggedIn.value = false
    localStorage.removeItem('user-logged-in')
    localStorage.removeItem('user-nickname')
    localStorage.removeItem('user-phone')
  }

  function updateNickname(newNickname: string) {
    if (info.value) {
      info.value.nickname = newNickname
      localStorage.setItem('user-nickname', newNickname)
    }
  }

  return { info, messages, loading, isLoggedIn, nickname, avatar, fetchUserInfo, fetchMessages, login, logout, updateNickname }
})
