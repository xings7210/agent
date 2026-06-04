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

export const getCheckinStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = getUserIdFromToken(req.headers.authorization)
    if (!userId) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const today = new Date().toISOString().split('T')[0]

    const [todayCheckin] = await pool.execute(
      'SELECT * FROM checkin_records WHERE user_id = ? AND checkin_date = ?',
      [userId, today]
    )
    const todayRecords = todayCheckin as any[]

    const [totalDays] = await pool.execute(
      'SELECT COUNT(*) as total FROM checkin_records WHERE user_id = ?',
      [userId]
    )
    const total = (totalDays as any[])[0].total

    const [consecutiveResult] = await pool.execute(
      `SELECT MAX(consecutive_days) as consecutive FROM checkin_records WHERE user_id = ?`,
      [userId]
    )
    const consecutive = (consecutiveResult as any[])[0].consecutive || 0

    const [userResult] = await pool.execute(
      'SELECT points FROM users WHERE id = ?',
      [userId]
    )
    const users = userResult as any[]
    const totalPoints = users.length > 0 ? users[0].points : 0

    const [monthRecords] = await pool.execute(
      `SELECT checkin_date FROM checkin_records
       WHERE user_id = ? AND checkin_date >= DATE_FORMAT(NOW(), '%Y-%m-01')
       ORDER BY checkin_date ASC`,
      [userId]
    )
    const monthDates = (monthRecords as any[]).map((r: any) => r.checkin_date)

    res.json({
      code: 200,
      data: {
        isCheckedToday: todayRecords.length > 0,
        totalDays: total,
        consecutiveDays: consecutive,
        totalPoints: totalPoints,
        checkedDates: monthDates
      },
      message: '获取成功'
    })
  } catch (error) {
    console.error('获取签到状态失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const doCheckin = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = getUserIdFromToken(req.headers.authorization)
    if (!userId) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    const [existingCheckin] = await pool.execute(
      'SELECT * FROM checkin_records WHERE user_id = ? AND checkin_date = ?',
      [userId, today]
    )
    const existing = existingCheckin as any[]

    if (existing.length > 0) {
      res.json({ code: 400, message: '今日已签到' })
      return
    }

    const [yesterdayCheckin] = await pool.execute(
      'SELECT consecutive_days FROM checkin_records WHERE user_id = ? AND checkin_date = ?',
      [userId, yesterday]
    )
    const yesterdayRecords = yesterdayCheckin as any[]
    let consecutiveDays = 1

    if (yesterdayRecords.length > 0) {
      consecutiveDays = yesterdayRecords[0].consecutive_days + 1
    }

    let pointsEarned = 10
    if (consecutiveDays >= 7) {
      pointsEarned = 20
    } else if (consecutiveDays >= 3) {
      pointsEarned = 15
    }

    await pool.execute(
      'INSERT INTO checkin_records (user_id, checkin_date, points_earned, consecutive_days) VALUES (?, ?, ?, ?)',
      [userId, today, pointsEarned, consecutiveDays]
    )

    await pool.execute(
      'UPDATE users SET points = points + ? WHERE id = ?',
      [pointsEarned, userId]
    )

    await pool.execute(
      'INSERT INTO point_records (user_id, type, points, description) VALUES (?, 1, ?, ?)',
      [userId, pointsEarned, `签到获得${pointsEarned}积分（连续${consecutiveDays}天）`]
    )

    const [userResult] = await pool.execute(
      'SELECT points FROM users WHERE id = ?',
      [userId]
    )
    const users = userResult as any[]

    res.json({
      code: 200,
      data: {
        pointsEarned,
        consecutiveDays,
        totalPoints: users[0]?.points || 0
      },
      message: '签到成功'
    })
  } catch (error) {
    console.error('签到失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}

export const getCheckinHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = getUserIdFromToken(req.headers.authorization)
    if (!userId) {
      res.json({ code: 401, message: '未授权' })
      return
    }

    const limit = parseInt(req.query.limit as string) || 30

    const [records] = await pool.execute(
      'SELECT * FROM checkin_records WHERE user_id = ? ORDER BY checkin_date DESC LIMIT ?',
      [userId, limit]
    )

    res.json({ code: 200, data: records, message: '获取成功' })
  } catch (error) {
    console.error('获取签到历史失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误' })
  }
}
