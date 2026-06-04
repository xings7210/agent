<template>
  <div class="profile-page">
    <el-row :gutter="20">
      <!-- 左侧：头像修改 -->
      <el-col :span="10">
        <el-card>
          <template #header>修改头像</template>
          <div class="avatar-section">
            <el-avatar :size="100" :src="avatarUrl" class="avatar-preview" />
            <div class="avatar-btns">
              <el-upload
                :auto-upload="false"
                :show-file-list="false"
                accept="image/*"
                @change="onSelectAvatar"
              >
                <el-button>选择头像</el-button>
              </el-upload>
              <el-button type="primary" :loading="uploading" @click="uploadAvatar">
                上传头像
              </el-button>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧：账户信息修改 -->
      <el-col :span="14">
        <el-card>
          <template #header>修改账户信息</template>
          <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
            <el-form-item label="用户名" prop="nickname">
              <el-input v-model="form.nickname" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="form.newPassword" type="password" show-password placeholder="请输入新密码" />
            </el-form-item>
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input v-model="form.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="submitting" @click="onSubmit">提交</el-button>
              <el-button @click="onReset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { updateUserInfo, changePassword } from '@/api/auth'

const authStore = useAuthStore()
const formRef = ref()
const submitting = ref(false)
const uploading = ref(false)
const avatarUrl = ref('')
const selectedFile = ref<File | null>(null)

const form = reactive({
  nickname: '',
  newPassword: '',
  confirmPassword: ''
})

const validateConfirm = (_rule: any, value: string, callback: any) => {
  if (value && value !== form.newPassword) {
    callback(new Error('两次密码输入不一致'))
  } else {
    callback()
  }
}

const rules = {
  nickname: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  newPassword: [{ min: 6, message: '密码至少6位', trigger: 'blur' }],
  confirmPassword: [{ validator: validateConfirm, trigger: 'blur' }]
}

function onSelectAvatar(file: any) {
  if (!file || !file.raw) {
    ElMessage.warning('请选择有效的图片文件')
    return
  }
  selectedFile.value = file.raw
  const reader = new FileReader()
  reader.onload = (e) => {
    avatarUrl.value = e.target?.result as string
    ElMessage.success('头像已选择')
  }
  reader.readAsDataURL(file.raw)
}

async function uploadAvatar() {
  if (!avatarUrl.value) {
    ElMessage.warning('请先选择头像')
    return
  }
  uploading.value = true
  try {
    await updateUserInfo({ avatar: avatarUrl.value })
    if (authStore.user) {
      authStore.user.avatar = avatarUrl.value
      localStorage.setItem('admin-user', JSON.stringify(authStore.user))
    }
    ElMessage.success('头像上传成功')
  } finally {
    uploading.value = false
  }
}

async function onSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    // 更新昵称
    await updateUserInfo({ nickname: form.nickname })
    if (authStore.user) authStore.user.nickname = form.nickname
    ElMessage.success('用户名修改成功')

    // 修改密码
    if (form.newPassword) {
      await changePassword('', form.newPassword)
      ElMessage.success('密码修改成功')
      form.newPassword = ''
      form.confirmPassword = ''
    }
  } finally {
    submitting.value = false
  }
}

function onReset() {
  form.nickname = authStore.user?.nickname || ''
  form.newPassword = ''
  form.confirmPassword = ''
  formRef.value?.clearValidate()
}

onMounted(async () => {
  await authStore.fetchUser()
  if (authStore.user) {
    form.nickname = authStore.user.nickname
    avatarUrl.value = authStore.user.avatar || ''
  }
})
</script>

<style scoped>
.profile-page {
  max-width: 900px;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 10px 0;
}
.avatar-preview {
  border: 2px solid #eee;
}
.avatar-btns {
  display: flex;
  gap: 10px;
}
</style>
