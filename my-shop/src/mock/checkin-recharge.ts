import Mock from 'mockjs'

let checkinData = {
  isCheckedToday: false,
  totalDays: 0,
  consecutiveDays: 0,
  totalPoints: 0,
  checkedDates: []
}

let checkinHistory: any[] = []

Mock.mock('/api/checkin/status', 'get', () => {
  return {
    code: 200,
    data: checkinData
  }
})

Mock.mock('/api/checkin', 'post', () => {
  const today = new Date().toISOString().split('T')[0]

  if (checkinData.isCheckedToday) {
    return { code: 400, message: '今日已签到' }
  }

  checkinData.consecutiveDays++
  checkinData.totalDays++
  checkinData.isCheckedToday = true

  let pointsEarned = 10
  if (checkinData.consecutiveDays >= 7) {
    pointsEarned = 20
  } else if (checkinData.consecutiveDays >= 3) {
    pointsEarned = 15
  }

  checkinData.totalPoints += pointsEarned
  checkinData.checkedDates.push(today)

  checkinHistory.unshift({
    id: Date.now(),
    checkin_date: today,
    points_earned: pointsEarned,
    consecutive_days: checkinData.consecutiveDays
  })

  return {
    code: 200,
    data: {
      pointsEarned,
      consecutiveDays: checkinData.consecutiveDays,
      totalPoints: checkinData.totalPoints
    },
    message: '签到成功'
  }
})

Mock.mock('/api/checkin/history', 'get', () => {
  return {
    code: 200,
    data: checkinHistory
  }
})

const rechargeOptionsData = [
  { amount: 10, label: '¥10', bonus: 0 },
  { amount: 50, label: '¥50', bonus: 0 },
  { amount: 100, label: '¥100', bonus: 10 },
  { amount: 200, label: '¥200', bonus: 20 },
  { amount: 500, label: '¥500', bonus: 60 },
  { amount: 1000, label: '¥1000', bonus: 150 }
]

let rechargeRecordsData: any[] = []
let userBalanceData = {
  balance: 1000.00,
  points: 500
}

Mock.mock('/api/recharge/options', 'get', () => {
  return {
    code: 200,
    data: rechargeOptionsData
  }
})

Mock.mock('/api/recharge', 'post', (options: any) => {
  const { amount, payment_method } = JSON.parse(options.body)

  if (!amount || amount <= 0) {
    return { code: 400, message: '充值金额必须大于0' }
  }

  let bonus = 0
  if (amount >= 100 && amount < 500) {
    bonus = 10
  } else if (amount >= 500 && amount < 1000) {
    bonus = 60
  } else if (amount >= 1000) {
    bonus = 150
  }

  const totalAmount = Number(amount) + bonus
  const orderNo = 'RE' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase()

  rechargeRecordsData.unshift({
    id: Date.now(),
    order_no: orderNo,
    amount: amount,
    bonus: bonus,
    payment_method: payment_method || 'wechat',
    status: 1,
    created_at: new Date().toISOString()
  })

  userBalanceData.balance += totalAmount

  return {
    code: 200,
    data: {
      orderNo,
      amount,
      bonus,
      totalAmount,
      newBalance: userBalanceData.balance
    },
    message: '充值成功'
  }
})

Mock.mock('/api/recharge/records', 'get', () => {
  return {
    code: 200,
    data: rechargeRecordsData
  }
})

Mock.mock('/api/user/balance', 'get', () => {
  return {
    code: 200,
    data: userBalanceData
  }
})
