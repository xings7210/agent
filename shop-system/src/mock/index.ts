import Mock from 'mockjs'

const PRODUCTS_STORAGE_KEY = 'myshop_admin_products'

// ---------- 管理员数据 ----------
let adminUser = {
  id: 1,
  username: 'admin',
  password: 'admin123',
  nickname: '超级管理员',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f4820eece2aec1655bd8a1png.png',
  email: 'admin@shop.com',
  phone: '13800138000'
}

// ---------- 分类数据 ----------
let categories: any[] = [
  { id: 1, name: '手机数码', level: 1, sort: 1, status: true, image: Mock.Random.image('100x100', '#409eff', '#fff', '手机'), createTime: '2025-01-01 10:00:00', children: [
    { id: 101, name: '智能手机', level: 2, parentId: 1, sort: 1, status: true, image: Mock.Random.image('100x100', '#67c23a', '#fff', '手机'), createTime: '2025-01-01 10:00:00' },
    { id: 102, name: '平板电脑', level: 2, parentId: 1, sort: 2, status: true, image: Mock.Random.image('100x100', '#e6a23c', '#fff', '平板'), createTime: '2025-01-01 10:00:00' },
    { id: 103, name: '智能穿戴', level: 2, parentId: 1, sort: 3, status: true, image: Mock.Random.image('100x100', '#f56c6c', '#fff', '穿戴'), createTime: '2025-01-01 10:00:00' },
    { id: 104, name: '耳机音箱', level: 2, parentId: 1, sort: 4, status: true, image: Mock.Random.image('100x100', '#909399', '#fff', '耳机'), createTime: '2025-01-01 10:00:00' },
  ]},
  { id: 2, name: '电脑办公', level: 1, sort: 2, status: true, image: Mock.Random.image('100x100', '#409eff', '#fff', '电脑'), createTime: '2025-01-01 10:00:00', children: [
    { id: 201, name: '笔记本', level: 2, parentId: 2, sort: 1, status: true, image: Mock.Random.image('100x100', '#67c23a', '#fff', '笔记本'), createTime: '2025-01-01 10:00:00' },
    { id: 202, name: '台式机', level: 2, parentId: 2, sort: 2, status: true, image: Mock.Random.image('100x100', '#e6a23c', '#fff', '台式机'), createTime: '2025-01-01 10:00:00' },
    { id: 203, name: '外设配件', level: 2, parentId: 2, sort: 3, status: true, image: Mock.Random.image('100x100', '#f56c6c', '#fff', '外设'), createTime: '2025-01-01 10:00:00' },
  ]},
  { id: 3, name: '服饰鞋包', level: 1, sort: 3, status: true, image: Mock.Random.image('100x100', '#409eff', '#fff', '服饰'), createTime: '2025-01-01 10:00:00', children: [
    { id: 301, name: '男装', level: 2, parentId: 3, sort: 1, status: true, image: Mock.Random.image('100x100', '#67c23a', '#fff', '男装'), createTime: '2025-01-01 10:00:00' },
    { id: 302, name: '女装', level: 2, parentId: 3, sort: 2, status: true, image: Mock.Random.image('100x100', '#e6a23c', '#fff', '女装'), createTime: '2025-01-01 10:00:00' },
  ]},
]

// ---------- 商品数据 ----------
const productNames = [
  'iPhone 15 Pro Max', 'Samsung Galaxy S24', '华为 Mate 60 Pro', '小米 14 Pro',
  'OPPO Find X7', 'vivo X100 Pro', 'OnePlus 12', '荣耀 Magic6 Pro',
  'MacBook Pro 14', '华为 MateBook X Pro', 'ThinkPad X1 Carbon', 'iPad Air',
  'AirPods Pro 2', '索尼 WH-1000XM5', 'Apple Watch Series 9', '华为 Watch GT4',
  'Nike Air Force 1', 'Adidas Ultraboost', '李宁 飞电3.0', '安踏 冠军跑鞋',
  '优衣库羽绒服', 'ZARA 西装外套', 'H&M 牛仔裤', 'UR 连衣裙'
]

const productDescriptions = [
  'A17 Pro芯片，钛金属设计',
  '骁龙8 Gen3，拍照旗舰',
  '昆仑玻璃，卫星通信',
  '徕卡影像，骁龙8 Gen3',
  '天玑9300，哈苏影像',
  '天玑9300，蔡司光学',
  '骁龙8 Gen3，哈苏影像',
  '骁龙8 Gen3，荣耀影像',
  'M3 Pro芯片，专业性能',
  '英特尔Evo认证，轻薄便携',
  '商务轻薄本，坚固耐用',
  'M2芯片，10.9英寸视网膜',
  '主动降噪，USB-C充电',
  '头戴降噪，30小时续航',
  '血氧监测，GPS定位',
  '蓝牙通话，强劲续航',
  '经典休闲鞋，百搭时尚',
  '缓震科技，跑步首选',
  '碳板跑鞋，竞速之选',
  '轻弹缓震，马拉松跑鞋',
  '保暖轻盈，时尚百搭',
  '修身剪裁，职业必备',
  '舒适面料，经典款式',
  '收腰设计，显瘦气质'
]

function loadProductsFromStorage() {
  const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return null
    }
  }
  return null
}

function saveProductsToStorage(products: any[]) {
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products))
}

function generateMockProducts() {
  return Mock.mock({
    'list|50': [{
      'id|+1': 1,
      'name|1': productNames,
      'categoryId|1-3': 1,
      'price|10-9999.2': 1,
      'originPrice|10-19999.2': 1,
      'stock|0-999': 1,
      'sales|0-9999': 1,
      'image': Mock.Random.image('300x300', Mock.Random.color(), '#fff', 'Product'),
      'description': '@pick(' + JSON.stringify(productDescriptions) + ')',
      'status|1': [true, true, true, false],
      'createTime': '@datetime("yyyy-MM-dd HH:mm:ss")',
      'updateTime': '@datetime("yyyy-MM-dd HH:mm:ss")'
    }]
  }).list
}

let products: any[] = loadProductsFromStorage() || generateMockProducts()
if (!localStorage.getItem(PRODUCTS_STORAGE_KEY)) {
  saveProductsToStorage(products)
}

// ---------- 仪表盘数据 ----------
const dashboardData = {
  orderCount: 1286,
  salesAmount: 59862.50,
  userCount: 4320,
  productCount: products.length,
  weeklySales: [
    { day: '周一', amount: 3200 },
    { day: '周二', amount: 2800 },
    { day: '周三', amount: 4500 },
    { day: '周四', amount: 3800 },
    { day: '周五', amount: 5200 },
    { day: '周六', amount: 6100 },
    { day: '周日', amount: 4800 }
  ],
  recentOrders: Mock.mock({
    'list|5': [{
      'id|+1': 10001,
      'orderNo': '@guid',
      'username': '@cname',
      'amount|50-5000.2': 1,
      'status|1': ['待付款', '待发货', '待收货', '已完成'],
      'createTime': '@datetime("yyyy-MM-dd HH:mm:ss")'
    }]
  }).list
}

// ---------- Mock 接口 ----------

// 登录
Mock.mock('/api/login', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body)
  if (username === adminUser.username && password === adminUser.password) {
    const token = 'mock-token-' + Date.now()
    return {
      code: 200,
      data: { token, user: { id: adminUser.id, nickname: adminUser.nickname, avatar: adminUser.avatar } },
      message: '登录成功'
    }
  }
  return { code: 400, message: '用户名或密码错误' }
})

// 获取用户信息
Mock.mock('/api/user/info', 'get', () => ({
  code: 200,
  data: {
    id: adminUser.id,
    nickname: adminUser.nickname,
    avatar: adminUser.avatar,
    email: adminUser.email,
    phone: adminUser.phone
  }
}))

// 更新用户信息
Mock.mock('/api/user/update', 'put', (options: any) => {
  const data = JSON.parse(options.body)
  adminUser = { ...adminUser, ...data }
  return { code: 200, message: '更新成功' }
})

// 修改密码
Mock.mock('/api/user/change-password', 'put', (options: any) => {
  const { oldPassword, newPassword } = JSON.parse(options.body)
  if (oldPassword !== adminUser.password) return { code: 400, message: '原密码错误' }
  adminUser.password = newPassword
  return { code: 200, message: '密码修改成功' }
})

// 仪表盘数据
Mock.mock('/api/dashboard', 'get', () => ({
  code: 200,
  data: dashboardData
}))

// 获取分类列表（扁平化返回）
Mock.mock('/api/categories', 'get', () => {
  const flat: any[] = []
  for (const cat of categories) {
    flat.push({ ...cat })
    if (cat.children) {
      for (const child of cat.children) {
        flat.push({ ...child, parentName: cat.name })
      }
    }
  }
  return { code: 200, data: flat }
})

// 获取一级分类（供新增二级分类时选择上级）
Mock.mock('/api/parent-categories', 'get', () => ({
  code: 200,
  data: categories.map((c: any) => ({ id: c.id, name: c.name }))
}))

// 添加分类
Mock.mock('/api/category', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  const newCat = { id: Date.now(), ...body, createTime: new Date().toLocaleString() }
  if (body.parentId) {
    const parent = categories.find((c: any) => c.id === body.parentId)
    if (parent) {
      newCat.parentName = parent.name
      parent.children.push(newCat)
    }
  } else {
    categories.push({ ...newCat, children: [] })
  }
  return { code: 200, message: '添加成功' }
})

// 更新分类
Mock.mock('/api/category', 'put', (options: any) => {
  const { id, ...data } = JSON.parse(options.body)
  for (const cat of categories) {
    if (cat.id === id) { Object.assign(cat, data); break }
    const child = cat.children.find((c: any) => c.id === id)
    if (child) { Object.assign(child, data); break }
  }
  return { code: 200, message: '更新成功' }
})

// 删除分类
Mock.mock(/\/api\/category\/\d+/, 'delete', (options: any) => {
  const id = Number(options.url.split('/').pop())
  // Try top-level
  const idx = categories.findIndex((c: any) => c.id === id)
  if (idx !== -1) { categories.splice(idx, 1); return { code: 200, message: '删除成功' } }
  // Try child
  for (const cat of categories) {
    const cIdx = cat.children.findIndex((c: any) => c.id === id)
    if (cIdx !== -1) { cat.children.splice(cIdx, 1); return { code: 200, message: '删除成功' } }
  }
  return { code: 404, message: '分类不存在' }
})

// 获取商品列表
Mock.mock(/\/api\/admin\/products(\?.*)?/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const keyword = url.searchParams.get('keyword') || ''
  const categoryId = url.searchParams.get('categoryId')
  const page = Number(url.searchParams.get('page')) || 1
  const pageSize = Number(url.searchParams.get('pageSize')) || 10

  let list = products
  if (keyword) list = list.filter((p: any) => p.name.includes(keyword))
  if (categoryId) list = list.filter((p: any) => p.categoryId === Number(categoryId))

  const total = list.length
  const start = (page - 1) * pageSize
  return {
    code: 200,
    data: { list: list.slice(start, start + pageSize), total, page, pageSize }
  }
})

// 添加商品
// 获取下一个商品ID（最大ID+1）
function getNextProductId() {
  if (products.length === 0) return 1
  const maxId = Math.max(...products.map(p => p.id))
  return maxId + 1
}

Mock.mock('/api/admin/product', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  const newProduct = {
    id: getNextProductId(),
    ...body,
    sales: 0,
    createTime: new Date().toLocaleString(),
    updateTime: new Date().toLocaleString()
  }
  products.unshift(newProduct)
  saveProductsToStorage(products)
  return { code: 200, message: '添加成功' }
})

// 更新商品
Mock.mock('/api/admin/product', 'put', (options: any) => {
  const { id, ...data } = JSON.parse(options.body)
  const idx = products.findIndex((p: any) => p.id === id)
  if (idx !== -1) {
    products[idx] = { ...products[idx], ...data, updateTime: new Date().toLocaleString() }
    saveProductsToStorage(products)
  }
  return { code: 200, message: '更新成功' }
})

// 删除商品
Mock.mock(/\/api\/admin\/product\/\d+/, 'delete', (options: any) => {
  const id = Number(options.url.split('/').pop())
  products = products.filter((p: any) => p.id !== id)
  saveProductsToStorage(products)
  return { code: 200, message: '删除成功' }
})

// 图片上传
Mock.mock('/api/upload', 'post', () => ({
  code: 200,
  data: { url: Mock.Random.image('300x300', Mock.Random.color(), '#fff', 'Upload') }
}))

console.log('Mock API (admin) initialized')
