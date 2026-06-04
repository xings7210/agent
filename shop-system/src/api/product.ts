import request from './index'

export function getProducts(params?: { keyword?: string; categoryId?: number; page?: number; pageSize?: number }) {
  return request.get('/admin/products', { params })
}

export function getProductDetail(id: number) {
  return request.get(`/admin/product/${id}`)
}

export function addProduct(data: any) {
  return request.post('/admin/product', data)
}

export function updateProduct(data: any) {
  return request.put('/admin/product', data)
}

export function deleteProduct(id: number) {
  return request.delete(`/admin/product/${id}`)
}

export function uploadImage() {
  return request.post('/upload')
}

export function getDashboard() {
  return request.get('/dashboard')
}
