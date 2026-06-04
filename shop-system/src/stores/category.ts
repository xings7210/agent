import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategories, addCategory, updateCategory, deleteCategory } from '@/api/category'

export const useCategoryStore = defineStore('category', () => {
  const list = ref<any[]>([])
  const loading = ref(false)

  async function fetchCategories() {
    loading.value = true
    try {
      list.value = await getCategories()
    } finally {
      loading.value = false
    }
  }

  async function add(data: any) {
    await addCategory(data)
    await fetchCategories()
  }

  async function update(data: any) {
    await updateCategory(data)
    await fetchCategories()
  }

  async function remove(id: number) {
    await deleteCategory(id)
    await fetchCategories()
  }

  return { list, loading, fetchCategories, add, update, remove }
})
