<template>
  <div class="cart-page">
    <NavBar title="购物车" :fixed="true" />

    <!-- 商品列表 -->
    <div class="cart-content">
      <div v-if="cartStore.list.length" class="cart-list">
        <van-card
          v-for="item in cartStore.list"
          :key="item.id"
          :title="item.name"
          :price="item.price"
          :thumb="item.image"
          :num="item.quantity"
          class="cart-card"
        >
          <template #tags>
            <van-checkbox
              :model-value="item.checked"
              icon-size="20px"
              @change="cartStore.toggleCheck(item.id, $event)"
            />
          </template>
          <template #footer>
            <div class="card-actions">
              <div class="qty-control">
                <van-button
                  size="small"
                  plain
                  class="qty-btn"
                  :disabled="item.quantity <= 1"
                  @click="cartStore.updateQuantity(item.id, -1)"
                >-</van-button>
                <span class="qty-num">{{ item.quantity }}</span>
                <van-button
                  size="small"
                  plain
                  class="qty-btn"
                  :disabled="item.quantity >= 99"
                  @click="cartStore.updateQuantity(item.id, 1)"
                >+</van-button>
              </div>
              <van-icon
                name="delete-o"
                size="18"
                color="#999"
                class="del-icon"
                @click="cartStore.removeFromCart(item.id)"
              />
            </div>
          </template>
        </van-card>
      </div>

      <van-empty v-else description="购物车是空的">
        <van-button type="primary" to="/">去逛逛</van-button>
      </van-empty>
    </div>

    <!-- 底部结算栏 -->
    <div class="bottom-bar" v-if="cartStore.list.length">
      <div class="select-all" @click="cartStore.toggleAllCheck(!cartStore.isAllChecked)">
        <van-checkbox
          :model-value="cartStore.isAllChecked"
          icon-size="20px"
        />
        <span class="select-all-text">全选</span>
      </div>
      <div class="total-info">
        <span class="total-label">合计：</span>
        <span class="total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
      </div>
      <button class="btn-checkout" @click="checkout">
        结算({{ cartStore.totalCount }})
      </button>
    </div>

    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { showToast, showDialog } from 'vant'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useAuthGuard } from '@/utils/authGuard'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const { checkLogin } = useAuthGuard()

async function checkout() {
  if (!checkLogin()) return
  if (!cartStore.checkedList.length) {
    showToast('请选择要结算的商品')
    return
  }

  showDialog({
    title: '确认结算',
    message: `共${cartStore.totalCount}件商品，合计¥${cartStore.totalPrice.toFixed(2)}`,
    confirmButtonText: '确认支付',
    cancelButtonText: '再想想',
    confirmButtonColor: '#ee0a24'
  }).then(async () => {
    // 创建订单
    const orderItems = cartStore.checkedList.map(item => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }))
    
    orderStore.createOrder(orderItems)
    
    // 删除购物车中选中的商品
    const checkedIds = cartStore.checkedIds
    for (const id of checkedIds) {
      await cartStore.removeFromCart(id)
    }
    
    showToast('订单提交成功')
    
    // 跳转到待付款页面
    router.push('/my')
  }).catch(() => {
    // 用户取消
  })
}

onMounted(() => {
  cartStore.fetchCart()
})
</script>

<style scoped>
.cart-page {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 110px;
}

.cart-content {
  margin-top: 46px;
}

.cart-list {
  padding: 8px 0;
}

.cart-card {
  margin: 0 8px 8px;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}

.qty-control {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  font-size: 14px;
  color: #666;
  border-color: #ddd;
  border-radius: 4px;
}

.qty-num {
  font-size: 14px;
  color: #333;
  min-width: 24px;
  text-align: center;
}

.del-icon {
  cursor: pointer;
}

/* 底部结算栏 */
.bottom-bar {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  height: 50px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 12px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
  z-index: 100;
}

.select-all {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.select-all-text {
  font-size: 14px;
  color: #333;
}

.total-info {
  flex: 1;
  padding: 0 12px;
  text-align: right;
}

.total-label {
  font-size: 13px;
  color: #666;
}

.total-price {
  color: #ee0a24;
  font-weight: 700;
  font-size: 16px;
}

.btn-checkout {
  width: 100px;
  height: 36px;
  background: #ee0a24;
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
</style>
