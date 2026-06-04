<template>
  <div class="settings-page">
    <NavBar title="设置" :fixed="true" :left-arrow="true" @click-left="goBack" />

    <div class="settings-content">
      <!-- 个人资料卡片 -->
      <div class="profile-card">
        <div class="profile-avatar" @click="editAvatar">
          <van-image
            :src="userStore.avatar || defaultAvatar"
            width="70"
            height="70"
            round
            fit="cover"
          />
          <div class="avatar-edit">
            <van-icon name="photograph" size="16" />
          </div>
        </div>
        <div class="profile-info">
          <div class="profile-name">{{ userStore.nickname }}</div>
          <div class="profile-id">ID: 10001</div>
        </div>
      </div>

      <!-- 设置列表 -->
      <div class="settings-list">
        <div class="settings-group">
          <div class="group-title">账号安全</div>
          <div class="setting-item" @click="editNickname">
            <van-icon name="user-o" size="20" class="setting-icon" />
            <span class="setting-label">修改昵称</span>
            <span class="setting-value">{{ userStore.nickname }}</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
          <div class="setting-item" @click="editPhone">
            <van-icon name="phone-o" size="20" class="setting-icon" />
            <span class="setting-label">手机号</span>
            <span class="setting-value">138****8888</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
          <div class="setting-item" @click="editPassword">
            <van-icon name="lock" size="20" class="setting-icon" />
            <span class="setting-label">修改密码</span>
            <span class="setting-value">******</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
        </div>

        <div class="settings-group">
          <div class="group-title">偏好设置</div>
          <div class="setting-item" @click="toggleNotification">
            <van-icon name="bell" size="20" class="setting-icon" />
            <span class="setting-label">消息通知</span>
            <van-switch v-model="notificationEnabled" size="18" />
          </div>
          <div class="setting-item" @click="editAddress">
            <van-icon name="location-o" size="20" class="setting-icon" />
            <span class="setting-label">收货地址</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
        </div>

        <div class="settings-group">
          <div class="group-title">账号管理</div>
          <div class="setting-item" @click="handleSwitchAccount">
            <van-icon name="switch-o" size="20" class="setting-icon" />
            <span class="setting-label">切换账号</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
        </div>

        <div class="settings-group">
          <div class="group-title">关于商城</div>
          <div class="setting-item" @click="goAbout">
            <van-icon name="info-o" size="20" class="setting-icon" />
            <span class="setting-label">关于我们</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
          <div class="setting-item" @click="goHelp">
            <van-icon name="question-o" size="20" class="setting-icon" />
            <span class="setting-label">帮助与反馈</span>
            <van-icon name="arrow" size="14" class="arrow-icon" />
          </div>
          <div class="setting-item">
            <van-icon name="cluster" size="20" class="setting-icon" />
            <span class="setting-label">当前版本</span>
            <span class="setting-value">v1.0.0</span>
          </div>
        </div>
      </div>

      <!-- 退出登录按钮 -->
      <div class="logout-section">
        <van-button block type="primary" color="#ee0a24" @click="handleLogout">
          退出登录
        </van-button>
      </div>
    </div>

    <!-- 修改昵称弹窗 -->
    <van-dialog
      v-model:show="nicknameDialogVisible"
      title="修改昵称"
      show-cancel-button
      @confirm="saveNickname"
    >
      <van-field
        v-model="tempNickname"
        placeholder="请输入新昵称"
        input-align="center"
      />
    </van-dialog>

    <!-- 修改密码弹窗 -->
    <van-dialog
      v-model:show="passwordDialogVisible"
      title="修改密码"
      show-cancel-button
      @confirm="savePassword"
    >
      <div style="padding: 16px">
        <van-field
          v-model="oldPassword"
          type="password"
          label="原密码"
          placeholder="请输入原密码"
        />
        <van-field
          v-model="newPassword"
          type="password"
          label="新密码"
          placeholder="请输入新密码（6-20位）"
        />
        <van-field
          v-model="confirmPassword"
          type="password"
          label="确认密码"
          placeholder="请再次输入新密码"
        />
      </div>
    </van-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showDialog } from 'vant'
import { useUserStore } from '@/stores/user'
import NavBar from '@/components/NavBar.vue'

const router = useRouter()
const userStore = useUserStore()
const defaultAvatar = 'https://img.yzcdn.cn/vant/cat.jpeg'

const notificationEnabled = ref(true)
const nicknameDialogVisible = ref(false)
const passwordDialogVisible = ref(false)
const tempNickname = ref('')
const oldPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

function goBack() {
  router.back()
}

function editAvatar() {
  showToast('头像修改功能开发中')
}

function editNickname() {
  tempNickname.value = userStore.nickname
  nicknameDialogVisible.value = true
}

function saveNickname() {
  if (!tempNickname.value.trim()) {
    showToast('昵称不能为空')
    return
  }
  if (tempNickname.value.length < 2 || tempNickname.value.length > 20) {
    showToast('昵称长度应为2-20个字符')
    return
  }
  userStore.updateNickname(tempNickname.value)
  showToast('昵称修改成功')
}

function editPhone() {
  showToast('手机号修改功能开发中')
}

function editPassword() {
  oldPassword.value = ''
  newPassword.value = ''
  confirmPassword.value = ''
  passwordDialogVisible.value = true
}

function savePassword() {
  if (!oldPassword.value) {
    showToast('请输入原密码')
    return
  }
  if (!newPassword.value) {
    showToast('请输入新密码')
    return
  }
  if (newPassword.value.length < 6 || newPassword.value.length > 20) {
    showToast('密码长度应为6-20位')
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    showToast('两次输入的密码不一致')
    return
  }
  if (oldPassword.value === newPassword.value) {
    showToast('新密码不能与原密码相同')
    return
  }
  showToast('密码修改成功')
  passwordDialogVisible.value = false
}

function toggleNotification() {
  notificationEnabled.value = !notificationEnabled.value
  showToast(notificationEnabled.value ? '已开启消息通知' : '已关闭消息通知')
}

function editAddress() {
  showToast('收货地址功能开发中')
}

function goAbout() {
  showDialog({
    title: '关于我们',
    message: '微商城 v1.0.0\n\n专注于为您提供优质的购物体验。\n\n© 2026 微商城团队'
  })
}

function goHelp() {
  showToast('帮助与反馈功能开发中')
}

function handleLogout() {
  showDialog({
    title: '退出登录',
    message: '确定要退出登录吗？退出后将无法查看订单等个人信息。',
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    confirmButtonColor: '#ee0a24'
  }).then(() => {
    userStore.logout()
    showToast('已退出登录')
    router.push('/my')
  }).catch(() => {})
}

function handleSwitchAccount() {
  showDialog({
    title: '切换账号',
    message: '确定要切换账号吗？当前账号将被退出。',
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    confirmButtonColor: '#ee0a24'
  }).then(() => {
    userStore.logout()
    showToast('请登录新账号')
    router.push('/my')
  }).catch(() => {})
}
</script>

<style scoped>
.settings-page {
  background: #f7f8fa;
  min-height: 100vh;
}

.settings-content {
  padding-top: 60px;
}

.profile-card {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  margin: 12px;
  padding: 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.profile-avatar {
  position: relative;
  cursor: pointer;
}

.avatar-edit {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 24px;
  height: 24px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.profile-info {
  flex: 1;
  color: #fff;
}

.profile-name {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.profile-id {
  font-size: 13px;
  opacity: 0.8;
}

.settings-list {
  margin: 0 12px;
}

.settings-group {
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}

.group-title {
  padding: 12px 16px 8px;
  font-size: 13px;
  color: #999;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-icon {
  color: #666;
  margin-right: 12px;
}

.setting-label {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.setting-value {
  font-size: 13px;
  color: #999;
  margin-right: 8px;
}

.arrow-icon {
  color: #ccc;
}

.logout-section {
  margin: 24px 12px;
}
</style>
