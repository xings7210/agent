import express from 'express'
import { getCartItems, addToCart, updateCartItem, removeCartItem, clearCart } from '../controllers/cart'

const router = express.Router()

router.get('/', getCartItems)
router.post('/', addToCart)
router.put('/:id', updateCartItem)
router.delete('/:id', removeCartItem)
router.delete('/', clearCart)

export default router
