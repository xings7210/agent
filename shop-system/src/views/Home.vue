<template>
  <div class="dashboard">
    <!-- 数据卡片 -->
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-card__inner">
            <div class="stat-card__info">
              <p class="stat-card__value">{{ dashboard.orderCount }}</p>
              <p class="stat-card__label">订单总数</p>
            </div>
            <el-icon :size="40" color="#409eff"><Document /></el-icon>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-card__inner">
            <div class="stat-card__info">
              <p class="stat-card__value">&yen;{{ dashboard.salesAmount?.toFixed(2) }}</p>
              <p class="stat-card__label">销售总额</p>
            </div>
            <el-icon :size="40" color="#67c23a"><Money /></el-icon>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-card__inner">
            <div class="stat-card__info">
              <p class="stat-card__value">{{ dashboard.userCount }}</p>
              <p class="stat-card__label">用户总数</p>
            </div>
            <el-icon :size="40" color="#e6a23c"><UserFilled /></el-icon>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-card__inner">
            <div class="stat-card__info">
              <p class="stat-card__value">{{ dashboard.productCount }}</p>
              <p class="stat-card__label">商品总数</p>
            </div>
            <el-icon :size="40" color="#f56c6c"><Goods /></el-icon>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表 + 近期订单 -->
    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="14">
        <el-card>
          <template #header>本周销售额趋势</template>
          <div style="height:300px">
            <div class="chart-placeholder">
              <div v-for="d in dashboard.weeklySales" :key="d.day" class="chart-bar-wrap">
                <div class="chart-bar" :style="{ height: (d.amount / 7000 * 200) + 'px' }" />
                <span class="chart-label">{{ d.day }}</span>
                <span class="chart-val">&yen;{{ d.amount }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card>
          <template #header>近期订单</template>
          <el-table :data="dashboard.recentOrders" size="small">
            <el-table-column prop="orderNo" label="订单号" width="100">
              <template #default="{ row }">
                {{ row.orderNo?.slice(0, 10) }}...
              </template>
            </el-table-column>
            <el-table-column prop="username" label="用户" width="70" />
            <el-table-column prop="amount" label="金额">
              <template #default="{ row }">&yen;{{ row.amount }}</template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="75">
              <template #default="{ row }">
                <el-tag size="small" :type="row.status === '已完成' ? 'success' : 'warning'">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Document, Money, UserFilled, Goods } from '@element-plus/icons-vue'
import { getDashboard } from '@/api/product'

const dashboard = ref<any>({
  orderCount: 0, salesAmount: 0, userCount: 0, productCount: 0,
  weeklySales: [], recentOrders: []
})

onMounted(async () => {
  try {
    dashboard.value = await getDashboard()
  } catch { /* ignore */ }
})
</script>

<style scoped>
.stat-card__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.stat-card__value {
  font-size: 28px;
  font-weight: 700;
  color: #333;
}
.stat-card__label {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}
.chart-placeholder {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 100%;
  padding-top: 40px;
}
.chart-bar-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}
.chart-bar {
  width: 32px;
  background: linear-gradient(to top, #409eff, #66b1ff);
  border-radius: 4px 4px 0 0;
  min-height: 4px;
}
.chart-label {
  font-size: 11px;
  color: #999;
  margin-top: 6px;
}
.chart-val {
  font-size: 10px;
  color: #666;
}
</style>
