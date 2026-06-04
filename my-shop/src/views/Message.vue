<template>
  <div class="message-page">
    <NavBar title="消息" :fixed="true" />

    <div class="message-list">
      <div
        v-for="group in messageGroups"
        :key="group.id"
        class="message-item"
        @click="openChat(group)"
      >
        <div class="msg-avatar">
          <van-image
            :src="group.avatar"
            width="48"
            height="48"
            round
            fit="cover"
          />
          <van-badge :content="group.unread" v-if="group.unread" />
        </div>
        <div class="msg-content">
          <div class="msg-top">
            <span class="msg-name">{{ group.name }}</span>
            <span class="msg-time">{{ group.time }}</span>
          </div>
          <p class="msg-text">{{ group.lastMsg }}</p>
        </div>
      </div>
    </div>

    <van-empty v-if="!messageGroups.length" description="暂无消息" />

    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getMessageGroups } from '@/api/user'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'

const router = useRouter()
const messageGroups = ref<any[]>([])

function openChat(group: any) {
  router.push(`/chat/${group.id}`)
}

onMounted(async () => {
  try {
    messageGroups.value = await getMessageGroups()
  } catch { /* ignore */ }
})
</script>

<style scoped>
.message-page {
  background: #f7f8fa;
  min-height: 100vh;
}

.message-list {
  margin-top: 46px;
  background: #fff;
}

.message-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
}
.message-item:active {
  background: #f7f8fa;
}

.msg-avatar {
  position: relative;
  flex-shrink: 0;
}

.msg-content {
  flex: 1;
  overflow: hidden;
}
.msg-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.msg-name {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}
.msg-time {
  font-size: 12px;
  color: #999;
  flex-shrink: 0;
  margin-left: 8px;
}
.msg-text {
  font-size: 13px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
