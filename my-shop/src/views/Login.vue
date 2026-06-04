<template>
  <div class="login-page">
    <div class="login-bg"></div>
    
    <div class="login-container">
      <div class="logo-section">
        <div class="logo-icon">🛒</div>
        <div class="logo-title">微商城</div>
        <div class="logo-subtitle">欢迎回来</div>
      </div>

      <div class="form-container">
        <van-field
          v-model="phone"
          type="tel"
          label="手机号"
          placeholder="请输入手机号"
          :rules="[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }]"
          class="form-field"
        />
        
        <van-field
          v-model="password"
          type="password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请输入密码' }, { minlength: 6, message: '密码长度至少6位' }]"
          class="form-field"
          :show-eye="true"
        />

        <div class="form-options">
          <van-checkbox v-model="rememberMe" shape="square" />
          <span class="option-text">记住我</span>
          <span class="forgot-password" @click="goForgotPassword">忘记密码？</span>
        </div>

        <van-button
          type="primary"
          block
          class="login-btn"
          :loading="loading"
          @click="handleLogin"
        >
          登 录
        </van-button>

        <div class="register-link">
          <span>还没有账号？</span>
          <span class="link-text" @click="goRegister">立即注册</span>
        </div>

        <div class="test-account">
          <div class="test-title">测试账号</div>
          <div class="test-info">
            <span class="label">账号：</span>
            <span class="value">13800138000</span>
          </div>
          <div class="test-info">
            <span class="label">密码：</span>
            <span class="value">123456</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">import { ref } from 'vue';
import { showToast } from 'vant';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
const router = useRouter();
const userStore = useUserStore();
const phone = ref('');
const password = ref('');
const rememberMe = ref(false);
const loading = ref(false);
// Mock 用户数据库
const mockUsers = [
 { phone: '13800138000', password: '123456', nickname: '微商城用户', id: 1 },
 { phone: '13900139000', password: '654321', nickname: 'VIP用户', id: 2 },
 { phone: '13700137000', password: 'admin123', nickname: '管理员', id: 3 }
];
async function handleLogin() {
 if (!phone.value.trim()) {
 showToast('请输入手机号');
 return;
 }
 if (!password.value.trim()) {
 showToast('请输入密码');
 return;
 }
 if (!/^1[3-9]\d{9}$/.test(phone.value)) {
 showToast('请输入正确的手机号');
 return;
 }
 if (password.value.length < 6) {
 showToast('密码长度至少6位');
 return;
 }
 loading.value = true;
 // 模拟登录请求延迟
 await new Promise(resolve => setTimeout(resolve, 800));
 // 验证用户
 const user = mockUsers.find(u => u.phone === phone.value && u.password === password.value);
 if (user) {
 // 登录成功
 userStore.info = {
 id: user.id,
 nickname: user.nickname,
 phone: user.phone,
 avatar: 'https://img.yzcdn.cn/vant/cat.jpeg'
 };
 userStore.login();
 // 如果勾选记住我，保存登录状态
 if (rememberMe.value) {
 localStorage.setItem('remember-me', 'true');
 }
 else {
 localStorage.removeItem('remember-me');
 }
 showToast('登录成功');
 router.push('/my');
 }
 else {
 showToast('手机号或密码错误');
 }
 loading.value = false;
}
function goRegister() {
 router.push('/register');
}
function goForgotPassword() {
 showToast('密码找回功能开发中');
}
// 自动填充测试账号
function fillTestAccount() {
 phone.value = '13800138000';
 password.value = '123456';
}
// 页面加载时检查记住我状态
if (localStorage.getItem('remember-me') === 'true') {
 rememberMe.value = true;
}
// 暴露给模板使用（用于测试账号点击）
defineExpose({ fillTestAccount });
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 300px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 50%, #ff8c42 100%);
  border-radius: 0 0 48px 48px;
}

.login-container {
  position: relative;
  z-index: 1;
  padding: 0 24px;
}

.logo-section {
  padding-top: 60px;
  text-align: center;
  margin-bottom: 32px;
}

.logo-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.logo-title {
  font-size: 28px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
}

.logo-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
}

.form-container {
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.form-field {
  margin-bottom: 16px;
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.option-text {
  font-size: 13px;
  color: #666;
  margin-left: 8px;
}

.forgot-password {
  font-size: 13px;
  color: #ee0a24;
}

.login-btn {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  border: none;
}

.register-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.link-text {
  color: #ee0a24;
  margin-left: 4px;
}

.test-account {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px dashed #e0e0e0;
}

.test-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.test-info {
  display: flex;
  align-items: center;
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.test-info .label {
  color: #999;
}

.test-info .value {
  font-family: monospace;
  color: #333;
}
</style>
