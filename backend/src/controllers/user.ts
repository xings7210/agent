import { Request, Response } from 'express'
import { pool } from '../config/database'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || 'shop_jwt_secret_key_2024'

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password, nickname, phone, email } = req.body

    if (!username || !password) {
      res.json({ code: 400, message: '用户名和密码不能为空' })
      return
    }

    const [existingUsers] = await pool.execute('SELECT id FROM users WHERE username = ?', [username])
    const existing = existingUsers as any[]

    if (existing.length > 0) {
      res.json({ code: 400, message: '用户名已存在' })
      return
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const [result] = await pool.execute(
      'INSERT INTO users (username, password, nickname, phone, email) VALUES (?, ?, ?, ?, ?)',
      [username, hashedPassword, nickname || username, phone || '', email || '']
    )

    const token = jwt.sign({ id: (result as any).insertId, username }, JWT_SECRET, { expiresIn: '7d' })

    res.json({
      code: 200,
      data: {
        id: (result as any).insertId,
        username,
        nickname: nickname || username,
        token
      },
      message: '注册成功'
    })
  } catch (error) {
    console.error('注册失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      res.json({ code: 400, message: '用户名和密码不能为空' })
      return
    }

    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username])
    const users = rows as any[]

    if (users.length === 0) {
      res.json({ code: 401, message: '用户名或密码错误' })
      return
    }

    const user = users[0]
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      res.json({ code: 401, message: '用户名或密码错误' })
      return
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' })

    const { password: _, ...userInfo } = user

    res.json({
      code: 200,
      data: {
        ...userInfo,
        token
      },
      message: '登录成功'
    })
  } catch (error) {
    console.error('登录失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getUserInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const token = authHeader.split(' ')[1]

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: number; username: string }

      const [rows] = await pool.execute('SELECT id, username, nickname, avatar, phone, email, balance, points, is_admin, created_at FROM users WHERE id = ?', [decoded.id])
      const users = rows as any[]

      if (users.length === 0) {
        res.json({ code: 404, message: '用户不存在' })
        return
      }

      res.json({ code: 200, data: users[0], message: '获取成功' })
    } catch (jwtError) {
      res.json({ code: 401, message: 'token无效或已过期' })
      return
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const updateUserInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nickname, avatar, phone, email } = req.body
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const token = authHeader.split(' ')[1]

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: number }

      await pool.execute(
        'UPDATE users SET nickname=?, avatar=?, phone=?, email=? WHERE id=?',
        [nickname, avatar, phone, email, decoded.id]
      )

      res.json({ code: 200, message: '更新成功' })
    } catch {
      res.json({ code: 401, message: 'token无效或已过期' })
    }
  } catch (error) {
    console.error('更新用户信息失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getUserBalance = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const token = authHeader.split(' ')[1]

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: number }

      const [rows] = await pool.execute('SELECT balance, points FROM users WHERE id = ?', [decoded.id])
      const users = rows as any[]

      if (users.length === 0) {
        res.json({ code: 404, message: '用户不存在' })
        return
      }

      res.json({ code: 200, data: users[0], message: '获取成功' })
    } catch {
      res.json({ code: 401, message: 'token无效或已过期' })
    }
  } catch (error) {
    console.error('获取余额失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const recharge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { amount } = req.body
    const authHeader = req.headers.authorization

    if (!amount || amount <= 0) {
      res.json({ code: 400, message: '充值金额必须大于0' })
      return
    }

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const token = authHeader.split(' ')[1]

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: number }

      await pool.execute('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, decoded.id])

      const [rows] = await pool.execute('SELECT balance FROM users WHERE id = ?', [decoded.id])
      const users = rows as any[]

      res.json({
        code: 200,
        data: { balance: users[0].balance },
        message: '充值成功'
      })
    } catch {
      res.json({ code: 401, message: 'token无效或已过期' })
    }
  } catch (error) {
    console.error('充值失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
