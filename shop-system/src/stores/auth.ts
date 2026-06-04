import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, getUserInfo } from '@/api/auth'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('admin-token') || '')
  const user = ref<any>(null)

  function isLoggedIn() {
    return !!token.value
  }

  async function login(username: string, password: string) {
    const res = await loginApi(username, password)
    token.value = res.token
    user.value = res.user
    localStorage.setItem('admin-token', res.token)
    localStorage.setItem('admin-user', JSON.stringify(res.user))
  }

  async function fetchUser() {
    try {
      user.value = await getUserInfo()
    } catch {
      logout()
    }
  }

  function loadUser() {
    const cached = localStorage.getItem('admin-user')
    if (cached) {
      try { user.value = JSON.parse(cached) } catch { /* ignore */ }
    }
  }

  function logout() {
    token.value = ''
    user.value = null
    localStorage.removeItem('admin-token')
    localStorage.removeItem('admin-user')
    router.push('/login')
  }

  return { token, user, isLoggedIn, login, fetchUser, loadUser, logout }
})
