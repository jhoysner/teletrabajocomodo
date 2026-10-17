<script setup lang="ts">
import { site, categories } from '../../site.config'

const { data: articles } = await useFetch('/api/articulos')
const byCat = (c: string) => (articles.value || []).filter((a) => a.category === c)

useSeoMeta({
  title: 'Guías para montar tu puesto de teletrabajo en casa',
  description: site.description,
  ogTitle: `${site.name}: guías para teletrabajar sin dolores`,
  ogDescription: site.description,
  ogType: 'website',
  ogUrl: site.url + '/',
})
useHead({
  link: [{ rel: 'canonical', href: site.url + '/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: site.url + '/',
        inLanguage: 'es-ES',
        description: site.description,
      }),
    },
  ],
})
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>Tu puesto de trabajo en casa, a la medida de tu cuerpo</h1>
          <p class="lead">
            Alturas, escritorios elevables, sillas y brazos de monitor explicados con centímetros, no con adjetivos.
            Para que compres una vez y aciertes.
          </p>
        </div>
        <AlturaCalculadora />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div v-for="(c, key) in categories" :key="key" class="topic">
          <div>
            <h2><NuxtLink :to="`/tema/${key}`">{{ c.name }}</NuxtLink></h2>
            <p class="intro">{{ c.intro }}</p>
          </div>
          <ArticleList :items="byCat(String(key))" />
        </div>
      </div>
    </section>
  </div>
</template>
