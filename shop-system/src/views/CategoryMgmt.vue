<template>
  <div class="category-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>分类管理</span>
          <el-button type="primary" @click="openDialog()">新增分类</el-button>
        </div>
      </template>

      <el-table :data="categoryStore.list" v-loading="categoryStore.loading" border stripe>
        <el-table-column label="分类图片" width="90">
          <template #default="{ row }">
            <el-image :src="row.image" fit="cover" style="width:50px;height:50px;border-radius:4px" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="分类名称" min-width="120" />
        <el-table-column label="分类级别" width="90">
          <template #default="{ row }">
            <el-tag :type="row.level === 1 ? 'primary' : 'success'" size="small">
              {{ row.level === 1 ? '一级' : '二级' }}
            </el-tag>
            <span v-if="row.level === 2" style="font-size:12px;color:#999;margin-left:4px">
              ({{ row.parentName }})
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="id" label="分类编号" width="90" />
        <el-table-column prop="sort" label="排序" width="70" />
        <el-table-column label="状态" width="70">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'" size="small">
              {{ row.status ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="openDialog(row)">编辑</el-button>
            <el-popconfirm title="确定删除该分类吗？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑分类' : '新增分类'"
      width="520px"
      @close="resetForm"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入分类名称" />
        </el-form-item>

        <el-form-item label="分类级别" prop="level">
          <el-radio-group v-model="form.level" :disabled="isEdit" @change="onLevelChange">
            <el-radio :value="1">一级分类</el-radio>
            <el-radio :value="2">二级分类</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 二级分类时选择上级 -->
        <el-form-item v-if="form.level === 2" label="上级分类" prop="parentId">
          <el-select v-model="form.parentId" placeholder="请选择上级分类" style="width:100%">
            <el-option
              v-for="p in parentCategories"
              :key="p.id"
              :label="p.name"
              :value="p.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="分类图片">
          <div style="display:flex;align-items:center;gap:10px">
            <el-input v-model="form.image" placeholder="图片URL" style="flex:1" />
            <el-upload
              :auto-upload="false"
              :show-file-list="false"
              accept="image/*"
              @change="onSelectImage"
            >
              <el-button>选择图片</el-button>
            </el-upload>
            <el-button @click="randomImage">随机图片</el-button>
          </div>
          <div v-if="form.image" style="margin-top:8px">
            <el-image :src="form.image" fit="cover" style="width:80px;height:80px;border-radius:6px" />
          </div>
        </el-form-item>

        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" active-text="启用" inactive-text="禁用" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useCategoryStore } from '@/stores/category'
import { getParentCategories } from '@/api/category'

const categoryStore = useCategoryStore()
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitting = ref(false)
const formRef = ref()
const parentCategories = ref<any[]>([])
const editId = ref<number | null>(null)

const form = reactive({
  name: '',
  level: 1,
  parentId: null as number | null,
  image: '',
  sort: 0,
  status: true
})

const rules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  level: [{ required: true, message: '请选择分类级别', trigger: 'change' }],
  parentId: [{ required: true, message: '请选择上级分类', trigger: 'change' }]
}

async function openDialog(row: any = null) {
  if (row) {
    isEdit.value = true
    editId.value = row.id
    form.name = row.name
    form.level = row.level || 1
    form.parentId = row.parentId || null
    form.image = row.image || ''
    form.sort = row.sort || 0
    form.status = row.status !== false
  } else {
    isEdit.value = false
    editId.value = null
  }

  // 加载上级分类列表
  if (!isEdit.value || form.level === 2) {
    try {
      parentCategories.value = await getParentCategories()
    } catch { /* ignore */ }
  }

  dialogVisible.value = true
}

function onLevelChange(val: number) {
  form.parentId = null
  if (val === 2) {
    getParentCategories().then(list => { parentCategories.value = list })
  }
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    const data: any = { ...form }
    if (data.level === 1) data.parentId = undefined

    if (isEdit.value) {
      data.id = editId.value
      await categoryStore.update(data)
      ElMessage.success('更新成功')
    } else {
      data.image = data.image || `https://picsum.photos/100/100?random=${Date.now()}`
      await categoryStore.add(data)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
  } finally {
    submitting.value = false
  }
}

async function handleDelete(id: number) {
  await categoryStore.remove(id)
  ElMessage.success('删除成功')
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

function randomImage() {
  form.image = `https://picsum.photos/100/100?random=${Date.now()}`
  ElMessage.success('随机图片已生成')
}

function resetForm() {
  form.name = ''
  form.level = 1
  form.parentId = null
  form.image = ''
  form.sort = 0
  form.status = true
  editId.value = null
}

onMounted(() => {
  categoryStore.fetchCategories()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
