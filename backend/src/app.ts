import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { testConnection } from './config/database'
import productRoutes from './routes/product'
import categoryRoutes from './routes/category'
import userRoutes from './routes/user'
import cartRoutes from './routes/cart'
import orderRoutes from './routes/order'
import checkinRoutes from './routes/checkin'
import rechargeRoutes from './routes/recharge'

dotenv.config()

const app = express()
const port = process.env.PORT || 3002

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

app.use('/api/products', productRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/users', userRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/checkin', checkinRoutes)
app.use('/api/recharge', rechargeRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '后端服务运行正常', timestamp: new Date().toISOString() })
})

app.get('/', (req, res) => {
  res.json({
    name: 'Shop Backend API',
    version: '1.0.0',
    description: '微商城后端服务',
    endpoints: [
      'GET /health - 健康检查',
      'GET /api/products - 获取商品列表',
      'GET /api/products/:id - 获取商品详情',
      'POST /api/products - 创建商品',
      'PUT /api/products/:id - 更新商品',
      'DELETE /api/products/:id - 删除商品',
      'GET /api/categories - 获取分类列表',
      'POST /api/users/register - 用户注册',
      'POST /api/users/login - 用户登录',
      'GET /api/users/info - 获取用户信息',
      'GET /api/cart - 获取购物车',
      'POST /api/cart - 添加购物车',
      'GET /api/orders - 获取订单列表',
      'GET /api/checkin/status - 获取签到状态',
      'POST /api/checkin - 签到',
      'GET /api/checkin/history - 获取签到历史',
      'GET /api/recharge/options - 获取充值选项',
      'POST /api/recharge - 充值',
      'GET /api/recharge/records - 获取充值记录'
    ]
  })
})

async function startServer() {
  try {
    await testConnection()

    app.listen(port, () => {
      console.log(`🚀 后端服务运行在 http://localhost:${port}`)
      console.log(`📚 API文档 http://localhost:${port}`)
    })
  } catch (error) {
    console.error('❌ 启动服务失败:', error)
    process.exit(1)
  }
}

startServer()
