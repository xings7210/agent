import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface OrderItem {
  id: number
  productId: number
  name: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: number
  orderNo: string
  items: OrderItem[]
  totalPrice: number
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  createTime: string
}

export const useOrderStore = defineStore('order', () => {
  const orders = ref<Order[]>([])
  const loading = ref(false)

  const pendingOrders = computed(() => orders.value.filter(o => o.status === 'pending'))
  const paidOrders = computed(() => orders.value.filter(o => o.status === 'paid'))
  const shippedOrders = computed(() => orders.value.filter(o => o.status === 'shipped'))
  const completedOrders = computed(() => orders.value.filter(o => o.status === 'completed'))

  function loadOrders() {
    const saved = localStorage.getItem('orders')
    if (saved) {
      try {
        orders.value = JSON.parse(saved)
      } catch {
        orders.value = []
      }
    }
  }

  function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders.value))
  }

  function createOrder(items: OrderItem[]): Order {
    const order: Order = {
      id: Date.now(),
      orderNo: `DD${Date.now()}`,
      items: [...items],
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'pending',
      createTime: new Date().toLocaleString('zh-CN')
    }
    orders.value.unshift(order)
    saveOrders()
    return order
  }

  function payOrder(orderId: number) {
    const order = orders.value.find(o => o.id === orderId)
    if (order && order.status === 'pending') {
      order.status = 'paid'
      saveOrders()
      return true
    }
    return false
  }

  function shipOrder(orderId: number) {
    const order = orders.value.find(o => o.id === orderId)
    if (order && order.status === 'paid') {
      order.status = 'shipped'
      saveOrders()
      return true
    }
    return false
  }

  function completeOrder(orderId: number) {
    const order = orders.value.find(o => o.id === orderId)
    if (order && order.status === 'shipped') {
      order.status = 'completed'
      saveOrders()
      return true
    }
    return false
  }

  function cancelOrder(orderId: number) {
    const order = orders.value.find(o => o.id === orderId)
    if (order && order.status === 'pending') {
      order.status = 'cancelled'
      saveOrders()
      return true
    }
    return false
  }

  return {
    orders,
    loading,
    pendingOrders,
    paidOrders,
    shippedOrders,
    completedOrders,
    loadOrders,
    createOrder,
    payOrder,
    shipOrder,
    completeOrder,
    cancelOrder
  }
})
