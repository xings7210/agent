import request from './index'

export function getCategories() {
  return request.get('/categories')
}

export function getCategoryProducts() {
  return request.get('/category-products')
}
