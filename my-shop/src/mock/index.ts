import Mock from 'mockjs'
import { productStorage } from '@/utils/productStorage'

const STORAGE_KEY = 'myshop_products'

// ---------- 商品数据 ----------
const productImages = [
  'https://img.alicdn.com/imgextra/i4/2215305705108/O1CN01FHv5Qz1huxv8nD5Wb_!!2215305705108.jpg',
  'https://img.alicdn.com/imgextra/i3/2215305705108/O1CN01Jv5m1z1huxv8nD5Wc_!!2215305705108.jpg',
  'https://img.alicdn.com/imgextra/i2/2215305705108/O1CN01Hv5m1z1huxv8nD5Wd_!!2215305705108.jpg',
  'https://img.alicdn.com/imgextra/i1/2215305705108/O1CN01Jv5m1z1huxv8nD5We_!!2215305705108.jpg',
  'https://img.alicdn.com/imgextra/i4/2215305705108/O1CN01FHv5Qz1huxv8nD5Wf_!!2215305705108.jpg',
  'https://img.alicdn.com/imgextra/i3/2215305705108/O1CN01Jv5m1z1huxv8nD5Wg_!!2215305705108.jpg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-4.jpeg',
  'https://img.yzcdn.cn/vant/apple-1.jpg',
  'https://img.yzcdn.cn/vant/apple-2.jpg',
  'https://img.yzcdn.cn/vant/apple-3.jpg',
  'https://img.yzcdn.cn/vant/apple-4.jpg',
  'https://img.yzcdn.cn/vant/ipad.jpeg',
  'https://img.yzcdn.cn/vant/tree.jpg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-4.jpeg',
  'https://img.yzcdn.cn/vant/apple-1.jpg',
  'https://img.yzcdn.cn/vant/apple-2.jpg',
  'https://img.yzcdn.cn/vant/apple-3.jpg',
  'https://img.yzcdn.cn/vant/apple-4.jpg',
  'https://img.yzcdn.cn/vant/ipad.jpeg',
  'https://img.yzcdn.cn/vant/tree.jpg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-4.jpeg'
]

const products = Mock.mock({
  'list|30': [{
    'id|+1': 1,
    'name|1': [
      'Apple iPhone 15 Pro Max 256GB',
      'Samsung Galaxy S24 Ultra',
      '华为 Mate 60 Pro',
      '小米 14 Pro',
      'OPPO Find X7 Ultra',
      'vivo X100 Pro',
      'Nike Air Jordan 1 Retro High OG',
      'Adidas Originals Samba OG',
      '优衣库轻薄羽绒服',
      '索尼 WH-1000XM5 无线降噪耳机',
      'Apple AirPods Pro 2',
      '戴森 V15 Detect 无绳吸尘器',
      'MacBook Pro 14英寸 M3 Pro',
      'iPad Air 11英寸 M2',
      'Apple Watch Series 9',
      'LEGO 机械组 兰博基尼 Sián',
      'Switch OLED 马力欧红蓝版',
      'PS5 轻薄版 光驱版',
      '兰蔻菁纯面霜 60ml',
      'SK-II 神仙水 230ml',
      '雅诗兰黛小棕瓶精华 50ml',
      '三只松鼠坚果大礼包 1888g',
      '良品铺子零食礼盒 2kg',
      '蒙牛特仑苏纯牛奶 250ml*16',
      '金龙鱼食用油 5L',
      '蓝月亮洗衣液 3kg',
      '维达抽纸 3层 120抽*24包',
      '农夫山泉矿泉水 550ml*24',
      '康师傅红烧牛肉面 整箱装',
      '旺旺大礼包 888g'
    ],
    'categoryId|1-6': 1,
    'price|10-9999.2': 1,
    'originPrice|10-19999.2': 1,
    'sales|0-9999': 1,
    'stock|0-999': 1,
    'description': Mock.Random.csentence(20, 40)
  }]
})

// 同步商品数据到 localStorage（仅在首次或数据变化时）
const defaultProducts = products.list.map((p: any) => ({
  id: p.id,
  name: p.name,
  categoryId: p.categoryId,
  price: p.price,
  originPrice: p.originPrice,
  image: p.image,
  images: p.images,
  sales: p.sales,
  stock: p.stock,
  description: p.description,
  status: true
}))

if (!productStorage.hasProducts()) {
  productStorage.setProducts(defaultProducts)
}

// 获取商品列表（优先从localStorage）
function getProductList() {
  const stored = productStorage.getProducts()
  return stored.length > 0 ? stored : defaultProducts
}

// 为每个商品添加真实图片
products.list.forEach((product: any, index: number) => {
  product.image = productImages[index] || productImages[0]
  product.images = [
    productImages[index] || productImages[0],
    productImages[(index + 1) % 30] || productImages[1],
    productImages[(index + 2) % 30] || productImages[2]
  ]
})

// 导出获取商品列表的函数
export function getProductListFromStorage() {
  return getProductList()
}

// ---------- 分类数据 ----------
const categories = [
  { id: 1, name: '今日爆款', icon: 'fire-o', children: [] },
  { id: 2, name: '好物分享', icon: 'share-o', children: [] },
  { id: 3, name: '推荐购买', icon: 'star-o', children: [] },
  { id: 4, name: '购物心得', icon: 'message-o', children: [] },
  { id: 5, name: '值得购买', icon: 'thumbs-up-o', children: [] },
  { id: 6, name: '每日优惠', icon: 'coupon-o', children: [] },
  { id: 7, name: '充值中心', icon: 'wallet-o', children: [] },
  { id: 8, name: '签到中心', icon: 'calendar-o', children: [] }
]

// ---------- 轮播图 ----------
const bannerImages = [
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-4.jpeg',
  'https://img.yzcdn.cn/vant/apple-1.jpg'
]

const banners = {
  list: bannerImages.map((img, index) => ({
    id: index + 1,
    image: img,
    productId: index + 1
  }))
}

// ---------- 购物车 ----------
let cartData: any[] = []

// ---------- 消息 ----------
const messageGroups = [
  {
    id: 1,
    name: '店铺助手',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '您的订单已发货，请注意查收',
    time: '12:30',
    unread: 3,
    type: 'store'
  },
  {
    id: 2,
    name: '订阅号消息',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '【限时抢购】爆款商品低至5折',
    time: '10:20',
    unread: 5,
    type: 'subscription'
  },
  {
    id: 3,
    name: '消息号',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '精选好物推荐，点击查看详情',
    time: '昨天',
    unread: 0,
    type: 'news'
  },
  {
    id: 4,
    name: '系统通知',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '版本已更新，请查看新功能',
    time: '周一',
    unread: 1,
    type: 'system'
  },
  {
    id: 5,
    name: '客服消息',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '您好，有什么可以帮您的？',
    time: '2025/12/15',
    unread: 0,
    type: 'service'
  },
  {
    id: 6,
    name: '活动通知',
    avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
    lastMsg: '双十二大促火热进行中',
    time: '2025/12/12',
    unread: 2,
    type: 'promotion'
  }
]

const messages = Mock.mock({
  'list|10': [{
    'id|+1': 1,
    'title|1': ['订单发货通知', '促销活动提醒', '系统通知', '优惠券到账', '支付成功'],
    'content': Mock.Random.csentence(10, 30),
    'time': '@datetime("yyyy-MM-dd HH:mm:ss")',
    'isRead|1': [true, false]
  }]
})

// ---------- 用户数据 ----------
const userInfo = {
  id: 1,
  nickname: '微商城用户',
  avatar: 'https://img.yzcdn.cn/vant/cat.jpeg',
  phone: '138****8888',
  balance: 998.00,
  couponCount: 3,
  collectCount: 12,
  orderCount: {
    waitPay: 2,
    waitDeliver: 1,
    waitReceive: 3,
    waitComment: 0
  }
}

// ---------- Mock 接口 ----------

// 获取轮播图
Mock.mock('/api/banners', 'get', () => ({
  code: 200,
  data: banners.list
}))

// 获取分类列表
Mock.mock('/api/categories', 'get', () => ({
  code: 200,
  data: categories
}))

// 获取商品列表（支持分类筛选 + 分页）
Mock.mock(/\/api\/products(\?.*)?/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const categoryId = url.searchParams.get('categoryId')
  const page = Number(url.searchParams.get('page')) || 1
  const pageSize = Number(url.searchParams.get('pageSize')) || 10
  const keyword = url.searchParams.get('keyword') || ''

  // 优先从localStorage获取商品数据
  let list = getProductList()

  if (categoryId) {
    const cid = Number(categoryId)
    // 如果是二级分类
    if (cid >= 100) {
      const parentId = Math.floor(cid / 100)
      list = list.filter((p: any) => p.categoryId === parentId)
    } else {
      list = list.filter((p: any) => p.categoryId === cid)
    }
  }
  if (keyword) {
    list = list.filter((p: any) => p.name.includes(keyword))
  }

  const total = list.length
  const start = (page - 1) * pageSize
  const paged = list.slice(start, start + pageSize)

  return {
    code: 200,
    data: { list: paged, total, page, pageSize }
  }
})

// 获取商品详情
Mock.mock(/\/api\/product\/\d+/, 'get', (options: any) => {
  const id = Number(options.url.split('/').pop())
  const list = getProductList()
  const product = list.find((p: any) => p.id === id)
  return {
    code: 200,
    data: product || null
  }
})

// 获取购物车列表
Mock.mock('/api/cart', 'get', () => ({
  code: 200,
  data: cartData
}))

// 添加到购物车
Mock.mock('/api/cart/add', 'post', (options: any) => {
  const { productId, quantity = 1 } = JSON.parse(options.body)
  const product = products.list.find((p: any) => p.id === productId)
  if (!product) return { code: 404, message: '商品不存在' }

  const exist = cartData.find((item: any) => item.productId === productId)
  if (exist) {
    exist.quantity += quantity
  } else {
    cartData.push({
      id: Date.now(),
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
      checked: true
    })
  }
  return { code: 200, message: '添加成功' }
})

// 更新购物车商品数量
Mock.mock('/api/cart/update', 'put', (options: any) => {
  const { id, quantity } = JSON.parse(options.body)
  const item = cartData.find((i: any) => i.id === id)
  if (item) item.quantity = quantity
  return { code: 200, message: '更新成功' }
})

// 删除购物车商品
Mock.mock('/api/cart/delete', 'delete', (options: any) => {
  const { ids } = JSON.parse(options.body)
  cartData = cartData.filter((i: any) => !ids.includes(i.id))
  return { code: 200, message: '删除成功' }
})

// 切换选中状态
Mock.mock('/api/cart/check', 'put', (options: any) => {
  const { id, checked } = JSON.parse(options.body)
  const item = cartData.find((i: any) => i.id === id)
  if (item) item.checked = checked
  return { code: 200, message: '更新成功' }
})

// 全选/取消全选
Mock.mock('/api/cart/check-all', 'put', (options: any) => {
  const { checked } = JSON.parse(options.body)
  cartData.forEach((i: any) => i.checked = checked)
  return { code: 200, message: '更新成功' }
})

// 获取消息分组列表
Mock.mock('/api/message-groups', 'get', () => ({
  code: 200,
  data: messageGroups
}))

// 获取消息列表
Mock.mock('/api/messages', 'get', () => ({
  code: 200,
  data: messages.list
}))

// 获取用户信息
Mock.mock('/api/user/info', 'get', () => ({
  code: 200,
  data: userInfo
}))

// 搜索热词
Mock.mock('/api/hot-search', 'get', () => ({
  code: 200,
  data: ['iPhone 15', '华为Mate60', '小米14', 'Nike', '戴森', '茅台', 'Switch', 'PS5']
}))

// 获取分类商品（每个分类下的商品列表，用于分类页）
Mock.mock('/api/category-products', 'get', () => {
  const data = categories.map((cat: any) => ({
    category: cat,
    products: products.list.filter((p: any) => p.categoryId === cat.id)
  }))
  return { code: 200, data }
})

// ---------- 签到数据 ----------
let checkinData = {
  isCheckedToday: false,
  totalDays: 0,
  consecutiveDays: 0,
  totalPoints: 0,
  checkedDates: []
}

let checkinHistory: any[] = []

// 获取签到状态
Mock.mock('/api/checkin/status', 'get', () => {
  return {
    code: 200,
    data: checkinData
  }
})

// 执行签到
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

// 获取签到历史
Mock.mock('/api/checkin/history', 'get', () => {
  return {
    code: 200,
    data: checkinHistory
  }
})

// ---------- 充值数据 ----------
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

// 获取充值选项
Mock.mock('/api/recharge/options', 'get', () => {
  return {
    code: 200,
    data: rechargeOptionsData
  }
})

// 执行充值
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

// 获取充值记录
Mock.mock('/api/recharge/records', 'get', () => {
  return {
    code: 200,
    data: rechargeRecordsData
  }
})

// 获取用户余额信息
Mock.mock('/api/user/balance', 'get', () => {
  return {
    code: 200,
    data: userBalanceData
  }
})

console.log('Mock API initialized')
