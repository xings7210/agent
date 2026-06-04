<template>
  <div class="product-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>商品管理</span>
          <div>
            <el-input
              v-model="keyword"
              placeholder="搜索商品名称"
              clearable
              style="width:220px;margin-right:8px"
              @clear="search"
              @keyup.enter="search"
            />
            <el-button type="primary" @click="openDialog()">新增商品</el-button>
          </div>
        </div>
      </template>

      <el-table :data="productStore.list" v-loading="productStore.loading" border stripe>
        <el-table-column prop="id" label="商品编号" width="80" />
        <el-table-column label="商品图片" width="80">
          <template #default="{ row }">
            <el-image :src="row.image" fit="cover" style="width:50px;height:50px;border-radius:4px" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" min-width="150" show-overflow-tooltip />
        <el-table-column label="商品价格" width="100">
          <template #default="{ row }">&yen;{{ row.price }}</template>
        </el-table-column>
        <el-table-column label="商品分类" width="100">
          <template #default="{ row }">
            <el-tag size="small">{{ categoryName(row.categoryId) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="商品库存" width="90" />
        <el-table-column prop="description" label="商品简介" width="180" show-overflow-tooltip />
        <el-table-column label="状态" width="70">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'" size="small">
              {{ row.status ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="openDialog(row)">编辑</el-button>
            <el-popconfirm title="确定删除该商品吗？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <div style="margin-top:16px;text-align:right">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="productStore.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @change="fetchData"
        />
      </div>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑商品' : '新增商品'"
      width="650px"
      @close="resetForm"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入商品名称" />
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="分类名称" prop="categoryId">
              <el-select v-model="form.categoryId" placeholder="请选择分类" style="width:100%">
                <el-option label="手机数码" :value="1" />
                <el-option label="电脑办公" :value="2" />
                <el-option label="服饰鞋包" :value="3" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品价格" prop="price">
              <el-input-number v-model="form.price" :min="0" :precision="2" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 商品图片 -->
        <el-form-item label="商品图片">
          <div style="display:flex;align-items:center;gap:8px">
            <el-input v-model="form.image" placeholder="图片URL" style="flex:1" />
            <el-upload
              :auto-upload="false"
              :show-file-list="false"
              accept="image/*"
              @change="onSelectImage"
            >
              <el-button>选择图片</el-button>
            </el-upload>
          </div>
        </el-form-item>

        <!-- 商品相册 -->
        <el-form-item label="商品相册">
          <div class="album-wrap">
            <div v-for="(img, i) in form.gallery" :key="i" class="album-item">
              <el-image :src="img" fit="cover" style="width:80px;height:80px;border-radius:4px" />
              <el-icon class="album-del" @click="removeGallery(i)"><CircleClose /></el-icon>
            </div>
            <el-upload
              :auto-upload="false"
              :show-file-list="false"
              accept="image/*"
              @change="onSelectGallery"
            >
              <div class="album-add">+</div>
            </el-upload>
          </div>
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="商品库存" prop="stock">
              <el-input-number v-model="form.stock" :min="0" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原价">
              <el-input-number v-model="form.originPrice" :min="0" :precision="2" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="商品规格">
          <el-input v-model="form.spec" placeholder="例如: 颜色:红色,蓝色; 尺寸:S,M,L" />
        </el-form-item>

        <el-form-item label="商品简介">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入商品简介" />
        </el-form-item>

        <el-form-item label="状态">
          <el-switch v-model="form.status" active-text="上架" inactive-text="下架" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          {{ isEdit ? '保存' : '新增' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { CircleClose } from '@element-plus/icons-vue'
import { useProductStore } from '@/stores/product'

const productStore = useProductStore()
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitting = ref(false)
const formRef = ref()
const keyword = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

const form = reactive({
  name: '',
  categoryId: 1,
  price: 0,
  originPrice: 0,
  stock: 0,
  image: '',
  gallery: [] as string[],
  spec: '',
  description: '',
  status: true,
  editId: null as number | null
})

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  stock: [{ required: true, message: '请输入库存', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }]
}

function onSelectImage(file: any) {
  if (!file || !file.raw) {
    ElMessage.warning('请选择有效的图片文件')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => {
    form.image = e.target?.result as string
    ElMessage.success('图片已选择')
  }
  reader.readAsDataURL(file.raw)
}

function onSelectGallery(file: any) {
  if (!file || !file.raw) {
    ElMessage.warning('请选择有效的图片文件')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => {
    form.gallery.push(e.target?.result as string)
    ElMessage.success('图片已添加')
  }
  reader.readAsDataURL(file.raw)
}

function removeGallery(i: number) {
  form.gallery.splice(i, 1)
}

function categoryName(id: number) {
  const map: Record<number, string> = { 1: '手机数码', 2: '电脑办公', 3: '服饰鞋包' }
  return map[id] || '未知'
}

function openDialog(product: any = null) {
  if (product) {
    isEdit.value = true
    form.name = product.name
    form.price = product.price
    form.originPrice = product.originPrice || 0
    form.stock = product.stock
    form.categoryId = product.categoryId
    form.status = product.status
    form.image = product.image || ''
    form.gallery = product.gallery || []
    form.spec = product.spec || ''
    form.description = product.description || ''
    form.editId = product.id
  } else {
    isEdit.value = false
    form.editId = null
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    const data: any = {
      name: form.name,
      price: form.price,
      originPrice: form.originPrice,
      stock: form.stock,
      categoryId: form.categoryId,
      status: form.status,
      image: form.image || `https://picsum.photos/300/300?random=${Date.now()}`,
      gallery: form.gallery,
      spec: form.spec,
      description: form.description
    }

    if (isEdit.value) {
      await productStore.update({ id: form.editId, ...data })
      ElMessage.success('更新成功')
    } else {
      await productStore.add(data)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
  } finally {
    submitting.value = false
  }
}

async function handleDelete(id: number) {
  await productStore.remove(id)
  ElMessage.success('删除成功')
  fetchData()
}

function search() {
  currentPage.value = 1
  fetchData()
}

function resetForm() {
  form.name = ''
  form.price = 0
  form.originPrice = 0
  form.stock = 0
  form.categoryId = 1
  form.status = true
  form.image = ''
  form.gallery = []
  form.spec = ''
  form.description = ''
  form.editId = null
}

function fetchData() {
  productStore.fetchProducts({ keyword: keyword.value, page: currentPage.value, pageSize: pageSize.value })
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.album-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
}
.album-item {
  position: relative;
}
.album-del {
  position: absolute;
  top: -6px;
  right: -6px;
  color: #f56c6c;
  cursor: pointer;
  background: #fff;
  border-radius: 50%;
  font-size: 16px;
}
.album-add {
  width: 80px;
  height: 80px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #999;
  cursor: pointer;
}
.album-add:hover {
  border-color: #409eff;
  color: #409eff;
}
</style>
