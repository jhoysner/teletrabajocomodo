<script setup lang="ts">
import { site, categories } from '../../site.config'
const { data: articles } = await useFetch('/api/articulos')
useSeoMeta({ title: 'Todas las guías', description: 'Índice completo de guías de teletrabajo, ordenadas por tema.' })
useHead({ link: [{ rel: 'canonical', href: `${site.url}/temas` }] })
</script>

<template>
  <div class="wrap">
    <header class="article-head" style="padding-top: 36px"><h1>Todas las guías</h1></header>
    <div class="section" style="padding-top: 32px">
      <div v-for="(c, key) in categories" :key="key" class="topic-block">
        <header class="topic-head">
          <span class="topic-icon"><TopicIcon :name="String(key)" :size="26" /></span>
          <div><h2><NuxtLink :to="`/tema/${key}`">{{ c.name }}</NuxtLink></h2></div>
        </header>
        <GuideGrid :items="(articles || []).filter((a) => a.category === key)" />
      </div>
    </div>
  </div>
</template>
