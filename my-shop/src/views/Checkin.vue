<template>
  <div class="checkin-page">
    <van-nav-bar left-arrow @click-left="router.back()" title="签到中心" />

    <div class="checkin-card">
      <div class="checkin-header">
        <div class="user-info">
          <van-image round width="50" height="50" :src="userInfo.avatar || defaultAvatar" />
          <div class="user-detail">
            <p class="user-name">{{ userInfo.nickname || '用户' }}</p>
            <p class="user-points">积分: {{ checkinStatus.totalPoints }}</p>
          </div>
        </div>
      </div>

      <div class="checkin-main">
        <div :class="['checkin-btn', checkinStatus.isCheckedToday ? 'checked' : '']" @click="handleCheckin">
          <van-icon :name="checkinStatus.isCheckedToday ? 'success' : 'calendar-check-o'" size="48" />
          <p class="checkin-text">
            {{ checkinStatus.isCheckedToday ? '今日已签到' : '立即签到' }}
          </p>
          <p v-if="!checkinStatus.isCheckedToday" class="checkin-tip">
            点击签到领{{ currentReward }}积分
          </p>
        </div>
      </div>

      <div class="checkin-stats">
        <div class="stat-item">
          <p class="stat-value">{{ checkinStatus.totalDays }}</p>
          <p class="stat-label">累计签到</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">{{ checkinStatus.consecutiveDays }}</p>
          <p class="stat-label">连续签到</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">{{ currentReward }}</p>
          <p class="stat-label">本次积分</p>
        </div>
      </div>
    </div>

    <div class="calendar-section">
      <h3 class="section-title">本月签到</h3>
      <div class="calendar">
        <div class="calendar-header">
          <span v-for="day in weekDays" :key="day">{{ day }}</span>
        </div>
        <div class="calendar-days">
          <div
            v-for="(day, index) in calendarDays"
            :key="index"
            :class="['day-item', day.isChecked ? 'checked' : '', day.isToday ? 'today' : '', day.isEmpty ? 'empty' : '']"
          >
            <span v-if="!day.isEmpty">{{ day.date }}</span>
            <van-icon v-if="day.isChecked" name="success" size="12" color="#07c160" />
          </div>
        </div>
      </div>
    </div>

    <div class="reward-section">
      <h3 class="section-title">连续签到奖励</h3>
      <div class="reward-list">
        <div
          v-for="reward in rewards"
          :key="reward.days"
          :class="['reward-item', checkinStatus.consecutiveDays >= reward.days ? 'achieved' : '']"
        >
          <div class="reward-left">
            <span class="reward-days">{{ reward.days }}天</span>
            <span class="reward-desc">连续签到</span>
          </div>
          <div class="reward-right">
            <span class="reward-points">+{{ reward.points }}积分</span>
            <van-icon v-if="checkinStatus.consecutiveDays >= reward.days" name="check-circle" color="#07c160" size="20" />
            <span v-else class="reward-status">未达成</span>
          </div>
        </div>
      </div>
    </div>

    <div class="rules-section">
      <h3 class="section-title">签到规则</h3>
      <ul class="rules-list">
        <li>每日签到可获得10积分</li>
        <li>连续签到3天额外奖励5积分（共15积分/天）</li>
        <li>连续签到7天额外奖励10积分（共20积分/天）</li>
        <li>中断签到后，连续天数将重新计算</li>
        <li>签到积分可在我-我的积分中查看</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showSuccessToast } from 'vant'
import request from '@/api'

const router = useRouter()
const defaultAvatar = 'https://picsum.photos/id/64/100/100'

const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const userInfo = ref<any>({
  nickname: '',
  avatar: '',
  balance: 0,
  points: 0
})

const checkinStatus = ref({
  isCheckedToday: false,
  totalDays: 0,
  consecutiveDays: 0,
  totalPoints: 0,
  checkedDates: [] as string[]
})

const rewards = [
  { days: 1, points: 10 },
  { days: 3, points: 15 },
  { days: 7, points: 20 },
  { days: 30, points: 50 }
]

const currentReward = computed(() => {
  const consecutive = checkinStatus.value.consecutiveDays
  if (consecutive >= 7) return 20
  if (consecutive >= 3) return 15
  return 10
})

const calendarDays = computed(() => {
  const year = new Date().getFullYear()
  const month = new Date().getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date().toISOString().split('T')[0]

  const days: any[] = []

  for (let i = 0; i < firstDay; i++) {
    days.push({ isEmpty: true })
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
    days.push({
      date: i,
      isChecked: checkinStatus.value.checkedDates.includes(dateStr),
      isToday: dateStr === today,
      isEmpty: false
    })
  }

  return days
})

const getUserInfo = async () => {
  try {
    const data = await request.get('/users/info')
    userInfo.value = data
  } catch (error) {
    console.error('获取用户信息失败', error)
  }
}

const getCheckinStatus = async () => {
  try {
    const data = await request.get('/checkin/status')
    checkinStatus.value = data
  } catch (error) {
    console.error('获取签到状态失败', error)
  }
}

const handleCheckin = async () => {
  if (checkinStatus.value.isCheckedToday) {
    return
  }

  try {
    const result = await request.post('/checkin')
    showSuccessToast(`签到成功！获得${result.pointsEarned}积分`)
    checkinStatus.value.isCheckedToday = true
    checkinStatus.value.consecutiveDays = result.consecutiveDays
    checkinStatus.value.totalPoints = result.totalPoints

    const today = new Date().toISOString().split('T')[0]
    if (!checkinStatus.value.checkedDates.includes(today)) {
      checkinStatus.value.checkedDates.push(today)
    }
    checkinStatus.value.totalDays++
  } catch (error: any) {
    console.error('签到失败', error)
  }
}

onMounted(() => {
  getUserInfo()
  getCheckinStatus()
})
</script>

<style scoped lang="scss">
.checkin-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

.checkin-card {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
  color: #fff;
  padding: 20px;
  margin-bottom: 12px;
}

.checkin-header {
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;

  .user-detail {
    .user-name {
      font-size: 16px;
      font-weight: 600;
    }
    .user-points {
      font-size: 14px;
      opacity: 0.9;
      margin-top: 4px;
    }
  }
}

.checkin-main {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.checkin-btn {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 3px dashed rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s;

  &:active {
    transform: scale(0.95);
  }

  &.checked {
    background: rgba(255, 255, 255, 0.3);
    border: 3px solid rgba(255, 255, 255, 0.8);
    cursor: default;
  }

  .checkin-text {
    font-size: 16px;
    font-weight: 600;
    margin-top: 8px;
  }

  .checkin-tip {
    font-size: 12px;
    opacity: 0.8;
    margin-top: 4px;
  }
}

.checkin-stats {
  display: flex;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 16px;

  .stat-item {
    text-align: center;

    .stat-value {
      font-size: 24px;
      font-weight: 600;
    }

    .stat-label {
      font-size: 12px;
      opacity: 0.9;
      margin-top: 4px;
    }
  }
}

.calendar-section,
.reward-section,
.rules-section {
  background: #fff;
  padding: 16px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.calendar {
  .calendar-header {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    font-size: 12px;
    color: #999;
    margin-bottom: 8px;
  }

  .calendar-days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;

    .day-item {
      height: 36px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      font-size: 14px;
      color: #333;
      position: relative;

      &.empty {
        background: transparent;
      }

      &.today {
        background: #fff0f0;
        color: #ee0a24;
        font-weight: 600;
      }

      &.checked {
        background: #f0f9f4;
        color: #07c160;

        span {
          font-weight: 600;
        }
      }
    }
  }
}

.reward-list {
  .reward-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-radius: 8px;
    background: #f5f5f5;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }

    &.achieved {
      background: #f0f9f4;
    }

    .reward-left {
      display: flex;
      align-items: center;
      gap: 8px;

      .reward-days {
        font-size: 16px;
        font-weight: 600;
        color: #333;
      }

      .reward-desc {
        font-size: 12px;
        color: #999;
      }
    }

    .reward-right {
      display: flex;
      align-items: center;
      gap: 8px;

      .reward-points {
        font-size: 14px;
        color: #07c160;
        font-weight: 500;
      }

      .reward-status {
        font-size: 12px;
        color: #999;
      }
    }
  }
}

.rules-section {
  .rules-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      font-size: 14px;
      color: #666;
      line-height: 1.8;
      padding-left: 20px;
      position: relative;

      &::before {
        content: '•';
        position: absolute;
        left: 8px;
        color: #ee0a24;
      }
    }
  }
}
</style>
