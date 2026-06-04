<template>
  <div class="register-page">
    <div class="register-bg"></div>
    
    <div class="register-container">
      <div class="logo-section">
        <div class="logo-icon">👋</div>
        <div class="logo-title">微商城</div>
        <div class="logo-subtitle">新用户注册</div>
      </div>

      <div class="form-container">
        <van-field
          v-model="phone"
          type="tel"
          label="手机号"
          placeholder="请输入手机号"
          class="form-field"
          @blur="validatePhone"
        />
        <van-field
          v-model="code"
          type="number"
          label="验证码"
          placeholder="请输入验证码"
          class="form-field"
        >
          <template #button>
            <van-button
              type="primary"
              size="small"
              :disabled="!canSendCode || countdown > 0"
              @click="sendCode"
            >
              {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
            </van-button>
          </template>
        </van-field>
        
        <van-field
          v-model="password"
          type="password"
          label="密码"
          placeholder="请设置密码（6-20位）"
          class="form-field"
          :show-eye="true"
        />
        
        <van-field
          v-model="confirmPassword"
          type="password"
          label="确认密码"
          placeholder="请再次输入密码"
          class="form-field"
          :show-eye="true"
        />

        <van-checkbox v-model="agreeTerms" shape="square" class="terms-checkbox">
          <span class="terms-text">
            我已阅读并同意
            <span class="terms-link">《用户协议》</span>
            和
            <span class="terms-link">《隐私政策》</span>
          </span>
        </van-checkbox>

        <van-button
          type="primary"
          block
          class="register-btn"
          :loading="loading"
          @click="handleRegister"
        >
          注 册
        </van-button>

        <div class="login-link">
          <span>已有账号？</span>
          <span class="link-text" @click="goLogin">立即登录</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">import { ref, computed } from 'vue';
import { showToast } from 'vant';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
const router = useRouter();
const userStore = useUserStore();
const phone = ref('');
const code = ref('');
const password = ref('');
const confirmPassword = ref('');
const agreeTerms = ref(false);
const countdown = ref(0);
const loading = ref(false);
// Mock 用户数据库（用于检查手机号是否已注册）
const mockUsers = [
 { phone: '13800138000', password: '123456', nickname: '微商城用户', id: 1 },
 { phone: '13900139000', password: '654321', nickname: 'VIP用户', id: 2 },
 { phone: '13700137000', password: 'admin123', nickname: '管理员', id: 3 }
];
const canSendCode = computed(() => {
 return /^1[3-9]\d{9}$/.test(phone.value);
});
function validatePhone() {
 if (phone.value && !/^1[3-9]\d{9}$/.test(phone.value)) {
 showToast('请输入正确的手机号');
 }
}
async function sendCode() {
 if (!canSendCode.value) {
 showToast('请输入正确的手机号');
 return;
 }
 // 检查手机号是否已注册
 const exists = mockUsers.some(u => u.phone === phone.value);
 if (exists) {
 showToast('该手机号已注册');
 return;
 }
 // 模拟发送验证码
 countdown.value = 60;
 showToast('验证码已发送');
 const timer = setInterval(() => {
 countdown.value--;
 if (countdown.value <= 0) {
 clearInterval(timer);
 }
 }, 1000);
 // 模拟验证码（实际应用中应该从服务端获取）
 localStorage.setItem('register-code', '1234');
}
async function handleRegister() {
 if (!phone.value.trim()) {
 showToast('请输入手机号');
 return;
 }
 if (!/^1[3-9]\d{9}$/.test(phone.value)) {
 showToast('请输入正确的手机号');
 return;
 }
 // 检查手机号是否已注册
 const exists = mockUsers.some(u => u.phone === phone.value);
 if (exists) {
 showToast('该手机号已注册');
 return;
 }
 if (!code.value.trim()) {
 showToast('请输入验证码');
 return;
 }
 // 验证验证码（模拟）
 if (code.value !== '1234') {
 showToast('验证码错误');
 return;
 }
 if (!password.value.trim()) {
 showToast('请设置密码');
 return;
 }
 if (password.value.length < 6 || password.value.length > 20) {
 showToast('密码长度应为6-20位');
 return;
 }
 if (!confirmPassword.value.trim()) {
 showToast('请确认密码');
 return;
 }
 if (password.value !== confirmPassword.value) {
 showToast('两次输入的密码不一致');
 return;
 }
 if (!agreeTerms.value) {
 showToast('请同意用户协议和隐私政策');
 return;
 }
 loading.value = true;
 // 模拟注册请求延迟
 await new Promise(resolve => setTimeout(resolve, 800));
 // 注册成功
 const newUserId = mockUsers.length + 1;
 userStore.info = {
 id: newUserId,
 nickname: `用户${newUserId}`,
 phone: phone.value,
 avatar: 'https://img.yzcdn.cn/vant/cat.jpeg'
 };
 userStore.login();
 showToast('注册成功');
 router.push('/my');
 loading.value = false;
}
function goLogin() {
 router.push('/login');
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
}

.register-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 280px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 48px 48px;
}

.register-container {
  position: relative;
  z-index: 1;
  padding: 0 24px;
}

.logo-section {
  padding-top: 50px;
  text-align: center;
  margin-bottom: 28px;
}

.logo-icon {
  font-size: 56px;
  margin-bottom: 12px;
}

.logo-title {
  font-size: 26px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 6px;
}

.logo-subtitle {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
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

.terms-checkbox {
  margin-bottom: 24px;
}

.terms-text {
  font-size: 12px;
  color: #999;
}

.terms-link {
  color: #667eea;
}

.register-btn {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.login-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.link-text {
  color: #667eea;
  margin-left: 4px;
}
</style>
