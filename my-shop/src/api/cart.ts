import request from './index'

export function getCartList() {
  return request.get('/cart')
}

export function addToCart(productId: number, quantity?: number) {
  return request.post('/cart/add', { productId, quantity })
}

export function updateCartQuantity(id: number, quantity: number) {
  return request.put('/cart/update', { id, quantity })
}

export function deleteCartItems(ids: number[]) {
  return request.delete('/cart/delete', { data: { ids } })
}

export function checkCartItem(id: number, checked: boolean) {
  return request.put('/cart/check', { id, checked })
}

export function checkAllCart(checked: boolean) {
  return request.put('/cart/check-all', { checked })
}
