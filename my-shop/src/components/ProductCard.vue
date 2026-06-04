<template>
  <div class="product-card" @click="$emit('click')">
    <van-image :src="image" :alt="name" fit="cover" class="product-card__image" />
    <div class="product-card__info">
      <p class="product-card__name">{{ name }}</p>
      <div class="product-card__price">
        <span class="product-card__price-current">&yen;{{ price }}</span>
        <span v-if="originPrice && originPrice > price" class="product-card__price-origin">&yen;{{ originPrice }}</span>
      </div>
      <p class="product-card__sales">已售 {{ sales }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  image: string
  name: string
  price: number
  originPrice?: number
  sales?: number
}>()

defineEmits<{
  click: []
}>()
</script>

<style scoped>
.product-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}
.product-card__image {
  width: 100%;
  aspect-ratio: 1;
}
.product-card__info {
  padding: 8px 10px;
}
.product-card__name {
  font-size: 13px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 6px;
}
.product-card__price-current {
  color: #ee0a24;
  font-size: 16px;
  font-weight: 700;
  margin-right: 4px;
}
.product-card__price-origin {
  color: #999;
  font-size: 11px;
  text-decoration: line-through;
}
.product-card__sales {
  color: #999;
  font-size: 11px;
  margin-top: 4px;
}
</style>
