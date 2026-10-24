<script setup lang="ts">
defineProps<{ items: any[]; showTopic?: boolean; cols?: 2 | 3 }>()
</script>

<template>
  <div class="grid" :class="cols === 2 ? 'grid-2' : 'grid-3'">
    <GuideCard v-for="g in items" :key="g.slug" :guide="g" :show-topic="showTopic" />
  </div>
</template>
