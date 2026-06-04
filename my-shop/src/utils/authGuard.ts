import { useRouter } from 'vue-router'
import { showDialog } from 'vant'

function isLoggedIn(): boolean {
  return localStorage.getItem('user-logged-in') === 'true'
}

export function useAuthGuard() {
  const router = useRouter()

  async function checkLogin(required: boolean = true): Promise<boolean> {
    if (!isLoggedIn() && required) {
      await showDialog({
        title: '提示',
        message: '请先登录或注册账号，以使用完整功能',
        confirmButtonText: '去登录',
        cancelButtonText: '稍后',
        confirmButtonColor: '#ee0a24'
      }).then(() => {
        router.push('/my')
      }).catch(() => {
        // 用户点击取消，不做任何操作
      })
      return false
    }
    return true
  }

  return { checkLogin }
}

export async function requireLogin(): Promise<boolean> {
  const router = useRouter()

  if (!isLoggedIn()) {
    await showDialog({
      title: '提示',
      message: '请先登录或注册账号，以使用完整功能',
      confirmButtonText: '去登录',
      cancelButtonText: '稍后',
      confirmButtonColor: '#ee0a24'
    }).then(() => {
      router.push('/my')
    }).catch(() => {})
    return false
  }
  return true
}
