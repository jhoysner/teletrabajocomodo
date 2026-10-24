<script setup lang="ts">
import { categories } from '../../site.config'

const props = defineProps<{
  guide: { slug: string; title: string; description: string; image?: string; category?: string; readingMinutes?: number }
  showTopic?: boolean
}>()
const topic = computed(() => (props.guide.category ? categories[props.guide.category] : undefined))
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/${guide.slug}`" class="card-link">
      <div class="card-thumb">
        <img v-if="guide.image" :src="guide.image" alt="" width="720" height="400" loading="lazy" decoding="async" />
      </div>
      <div class="card-body">
        <p v-if="showTopic && topic" class="card-topic">
          <TopicIcon :name="guide.category!" :size="16" />{{ topic.name }}
        </p>
        <h3 class="card-title">{{ guide.title }}</h3>
        <p class="card-desc">{{ guide.description }}</p>
        <p v-if="guide.readingMinutes" class="card-meta">{{ guide.readingMinutes }} min de lectura</p>
      </div>
    </NuxtLink>
  </article>
</template>
