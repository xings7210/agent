import Mock from 'mockjs'

const PRODUCTS_STORAGE_KEY = 'myshop_admin_products'

const categoriesData = [
  { id: 1, name: '今日爆款', icon: 'fire' },
  { id: 2, name: '好物分享', icon: 'star' },
  { id: 3, name: '推荐购买', icon: 'like' },
  { id: 4, name: '购物心得', icon: 'chat' },
  { id: 5, name: '值得购买', icon: 'check' },
  { id: 6, name: '每日优惠', icon: 'coupon' },
  { id: 7, name: '充值中心', icon: 'balance' },
  { id: 8, name: '签到中心', icon: 'calendar-check' }
]

const defaultProductsData = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    price: 8999,
    original_price: 9999,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg', 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'],
    description: 'A17 Pro芯片，钛金属设计',
    category_id: 1,
    stock: 100,
    is_hot: 1,
    is_new: 1
  },
  {
    id: 2,
    name: 'MacBook Pro 14',
    price: 14999,
    original_price: 16999,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'],
    description: 'M3 Pro芯片，专业性能',
    category_id: 2,
    stock: 50,
    is_hot: 1,
    is_new: 0
  },
  {
    id: 3,
    name: 'iPad Air',
    price: 4799,
    original_price: 5499,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg'],
    description: 'M2芯片，10.9英寸',
    category_id: 3,
    stock: 80,
    is_hot: 0,
    is_new: 1
  },
  {
    id: 4,
    name: 'AirPods Pro 2',
    price: 1899,
    original_price: 2199,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg'],
    description: '主动降噪，USB-C充电',
    category_id: 4,
    stock: 200,
    is_hot: 1,
    is_new: 1
  },
  {
    id: 5,
    name: 'Apple Watch Ultra 2',
    price: 6499,
    original_price: 7299,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'],
    description: '钛金属，户外探险',
    category_id: 5,
    stock: 30,
    is_hot: 1,
    is_new: 0
  },
  {
    id: 6,
    name: 'Magic Keyboard',
    price: 999,
    original_price: 1199,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
    images: ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg'],
    description: '妙控键盘，带数字键',
    category_id: 6,
    stock: 150,
    is_hot: 0,
    is_new: 1
  },
  {
    id: 7,
    name: '华为 Mate 60',
    price: 6999,
    original_price: 7999,
    image: 'https://picsum.photos/id/40/300/300',
    images: ['https://picsum.photos/id/40/800/800'],
    description: '昆仑玻璃，卫星通信',
    category_id: 1,
    stock: 120,
    is_hot: 1,
    is_new: 1
  },
  {
    id: 8,
    name: '小米14 Ultra',
    price: 6499,
    original_price: 7299,
    image: 'https://picsum.photos/id/50/300/300',
    images: ['https://picsum.photos/id/50/800/800'],
    description: '徕卡光学，拍照旗舰',
    category_id: 2,
    stock: 150,
    is_hot: 1,
    is_new: 1
  }
]

function loadProductsFromStorage() {
  const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY)
  if (stored) {
    try {
      const products = JSON.parse(stored)
      return products.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        original_price: p.originalPrice || p.original_price || p.price,
        originalPrice: p.originalPrice || p.original_price || p.price,
        image: p.image,
        images: p.images || p.gallery || (p.image ? [p.image] : []),
        description: p.description || '',
        category_id: p.categoryId || p.category_id || 1,
        categoryId: p.categoryId || p.category_id || 1,
        stock: p.stock || 0,
        sales: p.sales || 0,
        is_hot: p.is_hot !== undefined ? p.is_hot : 1,
        is_new: p.is_new !== undefined ? p.is_new : 1,
        tag: p.tag || ''
      }))
    } catch {
      return null
    }
  }
  return null
}

const productsData = loadProductsFromStorage() || defaultProductsData

Mock.mock('/api/categories', 'get', () => {
  return {
    code: 200,
    data: categoriesData,
    message: '获取成功'
  }
})

Mock.mock(/\/api\/products(\?.*)?$/, (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const params = Object.fromEntries(url.searchParams)

  const currentProducts = loadProductsFromStorage() || productsData
  let filteredProducts = [...currentProducts]

  if (params.category_id) {
    filteredProducts = filteredProducts.filter(p => p.categoryId === parseInt(params.category_id))
  }

  if (params.is_hot !== undefined) {
    filteredProducts = filteredProducts.filter(p => p.is_hot === parseInt(params.is_hot))
  }

  if (params.is_new !== undefined) {
    filteredProducts = filteredProducts.filter(p => p.is_new === parseInt(params.is_new))
  }

  if (params.keyword) {
    const keyword = params.keyword.toLowerCase()
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(keyword) ||
      p.description.toLowerCase().includes(keyword)
    )
  }

  const page = parseInt(params.page) || 1
  const limit = parseInt(params.limit) || 10
  const start = (page - 1) * limit
  const end = start + limit

  const paginatedProducts = filteredProducts.slice(start, end)

  return {
    code: 200,
    data: {
      list: paginatedProducts,
      total: filteredProducts.length,
      page,
      limit
    },
    message: '获取成功'
  }
})

Mock.mock(/\/api\/products\/(\d+)$/, (options: any) => {
  const id = parseInt(options.url.match(/\/api\/products\/(\d+)/)?.[1] || '0')
  const currentProducts = loadProductsFromStorage() || productsData
  const product = currentProducts.find(p => p.id === id)

  if (!product) {
    return { code: 404, message: '商品不存在' }
  }

  return {
    code: 200,
    data: product,
    message: '获取成功'
  }
})
