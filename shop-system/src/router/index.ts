import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { title: '登录' }
    },
    {
      path: '/',
      component: () => import('@/layouts/AdminLayout.vue'),
      redirect: '/home',
      children: [
        {
          path: 'home',
          name: 'Home',
          component: () => import('@/views/Home.vue'),
          meta: { title: '首页' }
        },
        {
          path: 'category',
          name: 'CategoryMgmt',
          component: () => import('@/views/CategoryMgmt.vue'),
          meta: { title: '分类管理' }
        },
        {
          path: 'product',
          name: 'ProductMgmt',
          component: () => import('@/views/ProductMgmt.vue'),
          meta: { title: '商品管理' }
        },
        {
          path: 'profile',
          name: 'Profile',
          component: () => import('@/views/Profile.vue'),
          meta: { title: '个人中心' }
        }
      ]
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('admin-token')
  if (to.name !== 'Login' && !token) {
    next('/login')
  } else if (to.name === 'Login' && token) {
    next('/')
  } else {
    next()
  }
})

router.afterEach(to => {
  document.title = (to.meta.title as string) || '微商城后台'
})

export default router
