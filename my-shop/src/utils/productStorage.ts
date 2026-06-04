const STORAGE_KEY = 'myshop_admin_products'

export interface Product {
  id: number
  name: string
  categoryId: number
  price: number
  originPrice?: number
  image: string
  images?: string[]
  sales?: number
  stock: number
  description?: string
  spec?: string
  status?: boolean
  gallery?: string[]
}

export const productStorage = {
  getProducts(): Product[] {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      try {
        return JSON.parse(data)
      } catch {
        return []
      }
    }
    return []
  },

  setProducts(products: Product[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  },

  getProductById(id: number): Product | undefined {
    const products = this.getProducts()
    return products.find(p => p.id === id)
  },

  addProduct(product: Omit<Product, 'id'>): Product {
    const products = this.getProducts()
    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0
    const newProduct = { ...product, id: maxId + 1 } as Product
    products.push(newProduct)
    this.setProducts(products)
    return newProduct
  },

  updateProduct(id: number, updates: Partial<Product>): boolean {
    const products = this.getProducts()
    const index = products.findIndex(p => p.id === id)
    if (index === -1) return false
    products[index] = { ...products[index], ...updates }
    this.setProducts(products)
    return true
  },

  deleteProduct(id: number): boolean {
    const products = this.getProducts()
    const index = products.findIndex(p => p.id === id)
    if (index === -1) return false
    products.splice(index, 1)
    this.setProducts(products)
    return true
  },

  clearProducts(): void {
    localStorage.removeItem(STORAGE_KEY)
  },

  hasProducts(): boolean {
    return localStorage.getItem(STORAGE_KEY) !== null
  }
}

export default productStorage
