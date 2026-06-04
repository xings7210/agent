import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getCartList, addToCart, updateCartQuantity, deleteCartItems, checkCartItem, checkAllCart } from '@/api/cart'

export const useCartStore = defineStore('cart', () => {
  const list = ref<any[]>([])
  const loading = ref(false)

  const checkedList = computed(() => list.value.filter(item => item.checked))
  const checkedIds = computed(() => checkedList.value.map(item => item.id))
  const isAllChecked = computed(() => list.value.length > 0 && list.value.every(item => item.checked))
  const totalPrice = computed(() => {
    return checkedList.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })
  const totalCount = computed(() => {
    return checkedList.value.reduce((sum, item) => sum + item.quantity, 0)
  })
  const checkedCount = computed(() => {
    return checkedList.value.length
  })

  async function fetchCart() {
    loading.value = true
    try {
      list.value = await getCartList()
    } finally {
      loading.value = false
    }
  }

  async function add(productId: number, quantity = 1) {
    await addToCart(productId, quantity)
    await fetchCart()
  }

  async function updateQuantity(id: number, delta: number) {
    const item = list.value.find(i => i.id === id)
    if (!item) return
    const newQty = item.quantity + delta
    if (newQty < 1 || newQty > 99) return
    await updateCartQuantity(id, newQty)
    await fetchCart()
  }

  async function removeFromCart(id: number) {
    await deleteCartItems([id])
    await fetchCart()
  }

  async function removeCheckedItems() {
    const ids = list.value.filter(item => item.checked).map(item => item.id)
    if (ids.length === 0) return
    await deleteCartItems(ids)
    await fetchCart()
  }

  async function toggleCheck(id: number, checked: boolean) {
    await checkCartItem(id, checked)
    await fetchCart()
  }

  async function toggleAllCheck(checked: boolean) {
    await checkAllCart(checked)
    await fetchCart()
  }

  return {
    list, loading, checkedList, checkedIds, isAllChecked, totalPrice, totalCount, checkedCount,
    fetchCart, add, updateQuantity, removeFromCart, removeCheckedItems, toggleCheck, toggleAllCheck
  }
})
