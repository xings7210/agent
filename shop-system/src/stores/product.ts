import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getProducts, addProduct, updateProduct, deleteProduct } from '@/api/product'
import { productStorage } from '@/utils/productStorage'

export const useProductStore = defineStore('productMgr', () => {
  const list = ref<any[]>([])
  const total = ref(0)
  const loading = ref(false)

  async function fetchProducts(params?: { keyword?: string; categoryId?: number; page?: number; pageSize?: number }) {
    loading.value = true
    try {
      const res = await getProducts(params)
      list.value = res.list
      total.value = res.total
    } finally {
      loading.value = false
    }
  }

  async function add(data: any) {
    const res = await addProduct(data)
    // 同步到 localStorage
    if (res && res.data) {
      productStorage.addProduct(res.data)
    }
    await fetchProducts()
  }

  async function update(data: any) {
    const { id, ...updates } = data
    // 同步到 localStorage
    productStorage.updateProduct(id, updates)
    await updateProduct(data)
    await fetchProducts()
  }

  async function remove(id: number) {
    // 同步到 localStorage
    productStorage.deleteProduct(id)
    await deleteProduct(id)
    await fetchProducts()
  }

  return { list, total, loading, fetchProducts, add, update, remove }
})
