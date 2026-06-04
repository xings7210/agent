import { Request, Response } from 'express'
import { pool } from '../config/database'

export const getOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const [rows] = await pool.execute(`
      SELECT o.*,
        (SELECT JSON_ARRAYAGG(
          JSON_OBJECT('id', oi.id, 'product_id', oi.product_id, 'product_name', oi.product_name, 'product_image', oi.product_image, 'price', oi.price, 'quantity', oi.quantity)
        ) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o
      ORDER BY o.created_at DESC
    `)

    res.json({ code: 200, data: rows, message: '获取成功' })
  } catch (error) {
    console.error('获取订单列表失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getOrderById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const [rows] = await pool.execute(`
      SELECT o.*,
        (SELECT JSON_ARRAYAGG(
          JSON_OBJECT('id', oi.id, 'product_id', oi.product_id, 'product_name', oi.product_name, 'product_image', oi.product_image, 'price', oi.price, 'quantity', oi.quantity)
        ) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o
      WHERE o.id = ?
    `, [id])

    const orders = rows as any[]

    if (orders.length === 0) {
      res.json({ code: 404, message: '订单不存在' })
      return
    }

    res.json({ code: 200, data: orders[0], message: '获取成功' })
  } catch (error) {
    console.error('获取订单详情失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const createOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { items, total_amount, pay_amount, shipping_address } = req.body
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    if (!items || items.length === 0) {
      res.json({ code: 400, message: '订单商品不能为空' })
      return
    }

    const orderNo = 'ORDER' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase()

    const [result] = await pool.execute(
      'INSERT INTO orders (order_no, total_amount, pay_amount, shipping_address) VALUES (?, ?, ?, ?)',
      [orderNo, total_amount, pay_amount, shipping_address || '']
    )

    const orderId = (result as any).insertId

    for (const item of items) {
      await pool.execute(
        'INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity) VALUES (?, ?, ?, ?, ?, ?)',
        [orderId, item.product_id, item.product_name, item.product_image, item.price, item.quantity]
      )

      await pool.execute('UPDATE products SET stock = stock - ?, sales = sales + ? WHERE id = ?', [item.quantity, item.quantity, item.product_id])
    }

    res.json({ code: 200, data: { order_id: orderId, order_no: orderNo }, message: '创建成功' })
  } catch (error) {
    console.error('创建订单失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (status === 1) {
      await pool.execute('UPDATE orders SET status = ?, pay_time = NOW() WHERE id = ?', [status, id])
    } else {
      await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id])
    }

    res.json({ code: 200, message: '更新成功' })
  } catch (error) {
    console.error('更新订单状态失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
