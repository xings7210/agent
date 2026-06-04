import request from './index'

export function getCategories() {
  return request.get('/categories')
}

export function getParentCategories() {
  return request.get('/parent-categories')
}

export function addCategory(data: any) {
  return request.post('/category', data)
}

export function updateCategory(data: any) {
  return request.put('/category', data)
}

export function deleteCategory(id: number) {
  return request.delete(`/category/${id}`)
}
