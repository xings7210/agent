import { Request, Response } from 'express'
import { pool } from '../config/database'

export const getCartItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const [rows] = await pool.execute(`
      SELECT ci.*, p.name, p.price, p.image, p.stock
      FROM cart_items ci
      LEFT JOIN products p ON ci.product_id = p.id
      ORDER BY ci.created_at DESC
    `)

    res.json({ code: 200, data: rows, message: '获取成功' })
  } catch (error) {
    console.error('获取购物车失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const addToCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const { product_id, quantity } = req.body
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    if (!product_id) {
      res.json({ code: 400, message: '商品ID不能为空' })
      return
    }

    const [existingItems] = await pool.execute(
      'SELECT id, quantity FROM cart_items WHERE product_id = ?',
      [product_id]
    )
    const items = existingItems as any[]

    if (items.length > 0) {
      const newQuantity = items[0].quantity + (quantity || 1)
      await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQuantity, items[0].id])
      res.json({ code: 200, data: { quantity: newQuantity }, message: '添加成功' })
    } else {
      const [result] = await pool.execute(
        'INSERT INTO cart_items (product_id, quantity) VALUES (?, ?)',
        [product_id, quantity || 1]
      )
      res.json({ code: 200, data: { id: (result as any).insertId }, message: '添加成功' })
    }
  } catch (error) {
    console.error('添加购物车失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const updateCartItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const { quantity, checked } = req.body

    if (quantity !== undefined) {
      await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ?', [quantity, id])
    }

    if (checked !== undefined) {
      await pool.execute('UPDATE cart_items SET checked = ? WHERE id = ?', [checked ? 1 : 0, id])
    }

    res.json({ code: 200, message: '更新成功' })
  } catch (error) {
    console.error('更新购物车失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const removeCartItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    await pool.execute('DELETE FROM cart_items WHERE id = ?', [id])

    res.json({ code: 200, message: '删除成功' })
  } catch (error) {
    console.error('删除购物车失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const clearCart = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.execute('DELETE FROM cart_items')

    res.json({ code: 200, message: '清空成功' })
  } catch (error) {
    console.error('清空购物车失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
