<script setup lang="ts">
defineProps<{ items: { slug: string; title: string; description: string }[] }>()
</script>

<template>
  <ul class="list">
    <li v-for="a in items" :key="a.slug">
      <NuxtLink :to="`/${a.slug}`">
        <span class="t">{{ a.title }}</span>
        <span class="d">{{ a.description }}</span>
      </NuxtLink>
    </li>
  </ul>
</template>
