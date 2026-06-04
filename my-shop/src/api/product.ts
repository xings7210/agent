import request from './index'

export function getBanners() {
  return request.get('/banners')
}

export function getProducts(params?: { categoryId?: number; page?: number; pageSize?: number; keyword?: string }) {
  return request.get('/products', { params })
}

export function getProductDetail(id: number) {
  return request.get(`/product/${id}`)
}

export function getHotSearch() {
  return request.get('/hot-search')
}
