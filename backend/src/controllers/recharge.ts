import { Request, Response } from 'express'
import { pool } from '../config/database'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || 'shop_jwt_secret_key_2024'

function getUserIdFromToken(authHeader: string | undefined): number | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number }
    return decoded.id
  } catch {
    return null
  }
}

export const getRechargeRecords = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = getUserIdFromToken(req.headers.authorization)
    if (!userId) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const [records] = await pool.execute(
      'SELECT * FROM recharge_records WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
      [userId]
    )

    res.json({ code: 200, data: records, message: '获取成功' })
  } catch (error) {
    console.error('获取充值记录失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const doRecharge = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = getUserIdFromToken(req.headers.authorization)
    if (!userId) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const { amount, payment_method = 'wechat' } = req.body

    if (!amount || amount <= 0) {
      res.json({ code: 400, message: '充值金额必须大于0' })
      return
    }

    let bonus = 0
    if (amount >= 100 && amount < 500) {
      bonus = 10
    } else if (amount >= 500 && amount < 1000) {
      bonus = 60
    } else if (amount >= 1000) {
      bonus = 150
    }

    const orderNo = 'RE' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase()

    await pool.execute(
      'INSERT INTO recharge_records (user_id, order_no, amount, bonus, payment_method, status) VALUES (?, ?, ?, ?, ?, 1)',
      [userId, orderNo, amount, bonus, payment_method]
    )

    const totalAmount = Number(amount) + bonus
    await pool.execute(
      'UPDATE users SET balance = balance + ? WHERE id = ?',
      [totalAmount, userId]
    )

    const [userResult] = await pool.execute(
      'SELECT balance FROM users WHERE id = ?',
      [userId]
    )
    const users = userResult as any[]

    res.json({
      code: 200,
      data: {
        orderNo,
        amount,
        bonus,
        totalAmount,
        newBalance: users[0]?.balance || 0
      },
      message: '充值成功'
    })
  } catch (error) {
    console.error('充值失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getRechargeOptions = async (req: Request, res: Response): Promise<void> => {
  try {
    const options = [
      { amount: 10, label: '¥10', bonus: 0 },
      { amount: 50, label: '¥50', bonus: 0 },
      { amount: 100, label: '¥100', bonus: 10 },
      { amount: 200, label: '¥200', bonus: 20 },
      { amount: 500, label: '¥500', bonus: 60 },
      { amount: 1000, label: '¥1000', bonus: 150 },
      { amount: 2000, label: '¥2000', bonus: 300 },
      { amount: 5000, label: '¥5000', bonus: 800 }
    ]

    res.json({ code: 200, data: options, message: '获取成功' })
  } catch (error) {
    console.error('获取充值选项失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
