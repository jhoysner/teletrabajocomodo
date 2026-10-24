<script setup lang="ts">
import { site, categories } from '../../../site.config'

const key = String(useRoute().params.cat)
const cat = categories[key]
if (!cat) throw createError({ statusCode: 404, statusMessage: 'Tema no encontrado', fatal: true })
const { data: articles } = await useFetch('/api/articulos')
const items = computed(() => (articles.value || []).filter((a) => a.category === key))

useSeoMeta({ title: `${cat.name}: guías y comparativas`, description: cat.intro, ogTitle: cat.name, ogUrl: `${site.url}/tema/${key}` })
useHead({ link: [{ rel: 'canonical', href: `${site.url}/tema/${key}` }] })
</script>

<template>
  <div class="wrap">
    <nav class="crumbs" aria-label="Ruta"><NuxtLink to="/">Inicio</NuxtLink></nav>
    <header class="article-head">
      <span class="topic-icon topic-icon-lg"><TopicIcon :name="key" :size="32" /></span>
      <h1>{{ cat.name }}</h1>
      <p class="lead">{{ cat.intro }}</p>
    </header>
    <div class="section" style="padding-top: 32px">
      <GuideGrid :items="items" />
    </div>
  </div>
</template>
