<template>
  <van-nav-bar
    :title="title"
    :left-arrow="showBack"
    :fixed="fixed"
    :placeholder="fixed"
    @click-left="$emit('back')"
  >
    <template #right>
      <slot name="right" />
    </template>
  </van-nav-bar>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  showBack?: boolean
  fixed?: boolean
}>()

defineEmits<{
  back: []
}>()
</script>
