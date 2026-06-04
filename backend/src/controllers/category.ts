import { Request, Response } from 'express'
import { pool } from '../config/database'

export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const { parent_id } = req.query

    let sql = 'SELECT * FROM categories'
    const params: any[] = []

    if (parent_id !== undefined) {
      sql += ' WHERE parent_id = ?'
      params.push(parent_id)
    }

    sql += ' ORDER BY sort_order ASC, id ASC'

    const [rows] = await pool.execute(sql, params)

    res.json({ code: 200, data: rows, message: '获取成功' })
  } catch (error) {
    console.error('获取分类列表失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const [rows] = await pool.execute('SELECT * FROM categories WHERE id = ?', [id])
    const categories = rows as any[]

    if (categories.length === 0) {
      res.json({ code: 404, message: '分类不存在' })
      return
    }

    res.json({ code: 200, data: categories[0], message: '获取成功' })
  } catch (error) {
    console.error('获取分类详情失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, icon, parent_id, sort_order } = req.body

    if (!name) {
      res.json({ code: 400, message: '分类名称不能为空' })
      return
    }

    const [result] = await pool.execute(
      'INSERT INTO categories (name, icon, parent_id, sort_order) VALUES (?, ?, ?, ?)',
      [name, icon || '', parent_id || 0, sort_order || 0]
    )

    res.json({ code: 200, data: { id: (result as any).insertId }, message: '创建成功' })
  } catch (error) {
    console.error('创建分类失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params
    const { name, icon, parent_id, sort_order } = req.body

    const [rows] = await pool.execute('SELECT id FROM categories WHERE id = ?', [id])
    const categories = rows as any[]

    if (categories.length === 0) {
      res.json({ code: 404, message: '分类不存在' })
      return
    }

    await pool.execute(
      'UPDATE categories SET name=?, icon=?, parent_id=?, sort_order=? WHERE id=?',
      [name, icon || '', parent_id || 0, sort_order || 0, id]
    )

    res.json({ code: 200, message: '更新成功' })
  } catch (error) {
    console.error('更新分类失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const [rows] = await pool.execute('SELECT id FROM categories WHERE id = ?', [id])
    const categories = rows as any[]

    if (categories.length === 0) {
      res.json({ code: 404, message: '分类不存在' })
      return
    }

    await pool.execute('DELETE FROM categories WHERE id = ?', [id])

    res.json({ code: 200, message: '删除成功' })
  } catch (error) {
    console.error('删除分类失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
