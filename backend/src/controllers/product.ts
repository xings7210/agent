import { Request, Response } from 'express'
import { pool } from '../config/database'

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category_id, is_hot, is_new, keyword, page = 1, limit = 10 } = req.query

    let sql = 'SELECT * FROM products WHERE 1=1'
    const params: any[] = []

    if (category_id) {
      sql += ' AND category_id = ?'
      params.push(category_id)
    }

    if (is_hot !== undefined) {
      sql += ' AND is_hot = ?'
      params.push(is_hot)
    }

    if (is_new !== undefined) {
      sql += ' AND is_new = ?'
      params.push(is_new)
    }

    if (keyword) {
      sql += ' AND (name LIKE ? OR description LIKE ?)'
      params.push(`%${keyword}%`, `%${keyword}%`)
    }

    sql += ' ORDER BY created_at DESC'

    const offset = (Number(page) - 1) * Number(limit)
    sql += ` LIMIT ${Number(limit)} OFFSET ${offset}`

    const [rows] = await pool.execute(sql, params)

    const [countResult] = await pool.execute('SELECT COUNT(*) as total FROM products')
    const total = (countResult as any[])[0].total

    res.json({
      code: 200,
      data: {
        list: rows,
        total,
        page: Number(page),
        limit: Number(limit)
      },
      message: '获取成功'
    })
  } catch (error) {
    console.error('获取商品列表失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id])
    const products = rows as any[]

    if (products.length === 0) {
      res.json({ code: 404, message: '商品不存在' })
      return
    }

    const product = products[0]
    if (product.images) {
      try {
        product.images = JSON.parse(product.images)
      } catch {
        product.images = []
      }
    } else {
      product.images = []
    }

    res.json({ code: 200, data: product, message: '获取成功' })
  } catch (error) {
    console.error('获取商品详情失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, original_price, image, images, description, category_id, stock, is_hot, is_new } = req.body

    if (!name || !price) {
      res.json({ code: 400, message: '商品名称和价格不能为空' })
      return
    }

    const [result] = await pool.execute(
      `INSERT INTO products (name, price, original_price, image, images, description, category_id, stock, is_hot, is_new)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, price, original_price || null, image || '', images ? JSON.stringify(images) : '', description || '', category_id || null, stock || 0, is_hot || 0, is_new || 0]
    )

    res.json({ code: 200, data: { id: (result as any).insertId }, message: '创建成功' })
  } catch (error) {
    console.error('创建商品失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const { name, price, original_price, image, images, description, category_id, stock, is_hot, is_new } = req.body

    const [rows] = await pool.execute('SELECT id FROM products WHERE id = ?', [id])
    const products = rows as any[]

    if (products.length === 0) {
      res.json({ code: 404, message: '商品不存在' })
      return
    }

    await pool.execute(
      `UPDATE products SET name=?, price=?, original_price=?, image=?, images=?, description=?, category_id=?, stock=?, is_hot=?, is_new=? WHERE id=?`,
      [name, price, original_price || null, image || '', images ? JSON.stringify(images) : '', description || '', category_id || null, stock || 0, is_hot || 0, is_new || 0, id]
    )

    res.json({ code: 200, message: '更新成功' })
  } catch (error) {
    console.error('更新商品失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const [rows] = await pool.execute('SELECT id FROM products WHERE id = ?', [id])
    const products = rows as any[]

    if (products.length === 0) {
      res.json({ code: 404, message: '商品不存在' })
      return
    }

    await pool.execute('DELETE FROM products WHERE id = ?', [id])

    res.json({ code: 200, message: '删除成功' })
  } catch (error) {
    console.error('删除商品失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
