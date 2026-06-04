import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
      meta: { title: '首页' }
    },
    {
      path: '/category',
      name: 'Category',
      component: () => import('@/views/Category.vue'),
      meta: { title: '分类' }
    },
    {
      path: '/product/:id',
      name: 'ProductDetail',
      component: () => import('@/views/ProductDetail.vue'),
      meta: { title: '商品详情' }
    },
    {
      path: '/message',
      name: 'Message',
      component: () => import('@/views/Message.vue'),
      meta: { title: '消息' }
    },
    {
      path: '/cart',
      name: 'Cart',
      component: () => import('@/views/Cart.vue'),
      meta: { title: '购物车' }
    },
    {
      path: '/my',
      name: 'My',
      component: () => import('@/views/My.vue'),
      meta: { title: '我的' }
    },
    {
      path: '/recharge',
      name: 'Recharge',
      component: () => import('@/views/Recharge.vue'),
      meta: { title: '充值中心' }
    },
    {
      path: '/checkin',
      name: 'Checkin',
      component: () => import('@/views/Checkin.vue'),
      meta: { title: '签到中心' }
    },
    {
      path: '/orders',
      name: 'Orders',
      component: () => import('@/views/Orders.vue'),
      meta: { title: '我的订单' }
    },
    {
      path: '/points',
      name: 'Points',
      component: () => import('@/views/Points.vue'),
      meta: { title: '我的积分' }
    },
    {
      path: '/coupons',
      name: 'Coupons',
      component: () => import('@/views/Coupons.vue'),
      meta: { title: '我的优惠券' }
    },
    {
      path: '/redpackets',
      name: 'Redpackets',
      component: () => import('@/views/Redpackets.vue'),
      meta: { title: '我的红包' }
    },
    {
      path: '/chat/:id',
      name: 'Chat',
      component: () => import('@/views/Chat.vue'),
      meta: { title: '客服聊天' }
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/Settings.vue'),
      meta: { title: '设置' }
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { title: '登录' }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/Register.vue'),
      meta: { title: '注册' }
    },
    {
      path: '/orders',
      name: 'Orders',
      component: () => import('@/views/Orders.vue'),
      meta: { title: '我的订单' }
    }
  ]
})

router.afterEach(to => {
  document.title = (to.meta.title as string) || '微商城'
})

export default router
