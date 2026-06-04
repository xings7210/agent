import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getBanners, getProducts, getProductDetail, getHotSearch } from '@/api/product'
import { getCategories } from '@/api/category'

export const useProductStore = defineStore('product', () => {
  const banners = ref<any[]>([])
  const categories = ref<any[]>([])
  const products = ref<any[]>([])
  const currentProduct = ref<any>(null)
  const hotSearch = ref<string[]>([])
  const loading = ref(false)
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(10)

  async function fetchBanners() {
    try {
      banners.value = await getBanners()
    } catch { /* ignore */ }
  }

  async function fetchCategories() {
    try {
      categories.value = await getCategories()
    } catch { /* ignore */ }
  }

  async function fetchProducts(params?: { categoryId?: number; keyword?: string; page?: number }) {
    loading.value = true
    try {
      const res = await getProducts({ ...params, pageSize: pageSize.value })
      products.value = res.list
      total.value = res.total
      page.value = res.page
    } finally {
      loading.value = false
    }
  }

  async function fetchProductDetail(id: number) {
    loading.value = true
    try {
      currentProduct.value = await getProductDetail(id)
    } finally {
      loading.value = false
    }
  }

  async function fetchHotSearch() {
    try {
      hotSearch.value = await getHotSearch()
    } catch { /* ignore */ }
  }

  return {
    banners, categories, products, currentProduct, hotSearch,
    loading, total, page, pageSize,
    fetchBanners, fetchCategories, fetchProducts, fetchProductDetail, fetchHotSearch
  }
})
