<template>
  <div class="chat-page">
    <NavBar :title="chatName" :fixed="true" :left-arrow="true" @click-left="goBack" />

    <div class="chat-content">
      <van-empty v-if="!messages.length" description="暂无消息" />

      <div v-else class="message-list">
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="message-item"
          :class="{ 'is-me': msg.isMe }"
        >
          <van-image
            v-if="!msg.isMe"
            :src="otherAvatar"
            width="36"
            height="36"
            round
            fit="cover"
            class="avatar"
          />
          <div class="message-bubble">
            <div class="message-text">{{ msg.text }}</div>
            <div class="message-time">{{ msg.time }}</div>
          </div>
          <van-image
            v-if="msg.isMe"
            :src="myAvatar"
            width="36"
            height="36"
            round
            fit="cover"
            class="avatar"
          />
        </div>
      </div>
    </div>

    <div class="chat-input">
      <van-field
        v-model="inputText"
        :placeholder="placeholder"
        @keyup.enter="sendMessage"
      />
      <van-button type="primary" size="small" @click="sendMessage">发送</van-button>
    </div>
  </div>
</template>

<script setup lang="ts">import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import NavBar from '@/components/NavBar.vue';
const route = useRoute();
const router = useRouter();
const inputText = ref('');
const myAvatar = 'https://img.yzcdn.cn/vant/cat.jpeg';
const otherAvatar = ref('https://img.yzcdn.cn/vant/leaf.jpg');
const chatName = ref('客服');
const placeholder = ref('请输入消息...');
interface Message {
 id: number;
 text: string;
 time: string;
 isMe: boolean;
}
const messages = ref<Message[]>([]);
// 根据不同的聊天ID返回不同的对话数据
const chatDataMap: Record<string, {
 name: string;
 avatar: string;
 placeholder: string;
 messages: Message[];
}> = {
 '1': {
 name: '在线客服',
 avatar: 'https://img.yzcdn.cn/vant/leaf.jpg',
 placeholder: '有什么问题可以问我哦~',
 messages: [
 { id: 1, text: '您好，欢迎来到微商城！有什么可以帮您的吗？', time: '10:00', isMe: false },
 { id: 2, text: '我想咨询一下商品问题', time: '10:01', isMe: true },
 { id: 3, text: '好的，请问您想咨询哪个商品呢？', time: '10:02', isMe: false },
 { id: 4, text: 'iPhone 15 有优惠吗？', time: '10:03', isMe: true },
 { id: 5, text: '目前iPhone 15正在参与618活动，全系优惠300元，还支持12期免息分期。', time: '10:04', isMe: false }
 ]
 },
 '2': {
 name: '订单助手',
 avatar: 'https://img.yzcdn.cn/vant/apple.jpg',
 placeholder: '请输入订单号查询...',
 messages: [
 { id: 1, text: '您好！我是您的订单小助手，请问有什么可以帮您查询的？', time: '14:00', isMe: false },
 { id: 2, text: '我的订单什么时候发货？', time: '14:05', isMe: true },
 { id: 3, text: '请提供您的订单号，我来帮您查询物流状态。', time: '14:06', isMe: false }
 ]
 },
 '3': {
 name: '活动通知',
 avatar: 'https://img.yzcdn.cn/vant/orange.png',
 placeholder: '查看最新活动信息',
 messages: [
 { id: 1, text: '🎉 618年中大促开始啦！全场商品低至5折起！', time: '09:00', isMe: false },
 { id: 2, text: '活动时间：6月1日-6月18日', time: '09:01', isMe: false },
 { id: 3, text: '每日签到还能领取额外优惠券哦~', time: '09:02', isMe: false }
 ]
 },
 '4': {
 name: '系统消息',
 avatar: 'https://img.yzcdn.cn/vant/cloud.png',
 placeholder: '查看系统通知',
 messages: [
 { id: 1, text: '您的账号已成功升级为VIP会员！', time: '10:30', isMe: false },
 { id: 2, text: 'VIP会员专享权益：全场商品95折、专属客服、优先发货', time: '10:31', isMe: false },
 { id: 3, text: '感谢您的支持！', time: '10:32', isMe: false }
 ]
 },
 '5': {
 name: '优惠推送',
 avatar: 'https://img.yzcdn.cn/vant/green.png',
 placeholder: '领取优惠券',
 messages: [
 { id: 1, text: '🎁 您有一张满100减20优惠券待领取！', time: '11:00', isMe: false },
 { id: 2, text: '使用有效期：7天', time: '11:01', isMe: false },
 { id: 3, text: '点击领取', time: '11:02', isMe: false }
 ]
 },
 '6': {
 name: '物流提醒',
 avatar: 'https://img.yzcdn.cn/vant/yellow.png',
 placeholder: '查询物流信息',
 messages: [
 { id: 1, text: '您的订单【202406010001】已发货', time: '16:00', isMe: false },
 { id: 2, text: '快递公司：顺丰速运', time: '16:01', isMe: false },
 { id: 3, text: '快递单号：SF1234567890', time: '16:02', isMe: false },
 { id: 4, text: '预计送达时间：6月3日 14:00前', time: '16:03', isMe: false }
 ]
 }
};
function loadChatData() {
 const chatId = route.params.id as string;
 const chatData = chatDataMap[chatId] || chatDataMap['1'];
 chatName.value = chatData.name;
 otherAvatar.value = chatData.avatar;
 placeholder.value = chatData.placeholder;
 messages.value = [...chatData.messages];
}
function sendMessage() {
 if (!inputText.value.trim()) {
 showToast('请输入消息内容');
 return;
 }
 const newMsg: Message = {
 id: Date.now(),
 text: inputText.value,
 time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
 isMe: true
 };
 messages.value.push(newMsg);
 inputText.value = '';
 // 根据不同类型的聊天返回不同的回复
 setTimeout(() => {
 const replyMsg: Message = {
 id: Date.now() + 1,
 text: getReplyMessage(),
 time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
 isMe: false
 };
 messages.value.push(replyMsg);
 }, 1000);
}
function getReplyMessage(): string {
 const chatId = route.params.id as string;
 const replies: Record<string, string[]> = {
 '1': ['好的，我已经收到您的消息，正在为您处理...', '感谢您的咨询，我们会尽快回复您！', '请问还有其他问题需要帮助吗？'],
 '2': ['请您提供订单号，我来帮您查询。', '好的，我已经记录下您的问题，稍后给您回复。', '订单查询需要一些时间，请您耐心等待。'],
 '3': ['最新活动信息会第一时间通知您！', '活动优惠多多，记得准时参加哦~', '更多优惠活动请关注消息通知。'],
 '4': ['感谢您的关注！', '系统消息会及时通知您重要信息。', '如有任何问题，请随时联系客服。'],
 '5': ['优惠券已发送到您的账户！', '记得在有效期内使用哦~', '更多优惠等你来领！'],
 '6': ['物流信息会实时更新，请您留意。', '如有任何物流问题，请联系客服。', '感谢您的耐心等待！']
 };
 const replyList = replies[chatId] || replies['1'];
 return replyList[Math.floor(Math.random() * replyList.length)];
}
function goBack() {
 router.back();
}
onMounted(() => {
 loadChatData();
});
</script>

<style scoped>
.chat-page {
  background: #f7f8fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.chat-content {
  flex: 1;
  padding: 46px 12px 60px;
  overflow-y: auto;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message-item {
  display: flex;
  gap: 10px;
  max-width: 80%;
}

.message-item.is-me {
  align-self: flex-end;
  flex-direction: row;
}

.message-item:not(.is-me) {
  align-self: flex-start;
}

.avatar {
  flex-shrink: 0;
}

.message-bubble {
  background: #fff;
  padding: 10px 14px;
  border-radius: 8px;
  max-width: 100%;
}

.is-me .message-bubble {
  background: #ee0a24;
  color: #fff;
}

.message-text {
  font-size: 14px;
  line-height: 1.5;
  word-break: break-word;
}

.message-time {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}

.is-me .message-time {
  color: rgba(255, 255, 255, 0.7);
  text-align: right;
}

.chat-input {
  position: fixed;
  bottom: 60px;
  left: 0;
  right: 0;
  display: flex;
  gap: 10px;
  padding: 10px 12px;
  background: #fff;
  border-top: 1px solid #eee;
}

.chat-input :deep(.van-field) {
  flex: 1;
}
</style>
