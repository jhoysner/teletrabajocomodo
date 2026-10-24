<script setup lang="ts">
import { site, categories } from '../../site.config'

const { data: articles } = await useFetch('/api/articulos')
const byCat = (c: string) => (articles.value || []).filter((a) => a.category === c).slice(0, 6)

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
        <div class="hero-text">
          <h1>Tu puesto de trabajo en casa, a la medida de tu cuerpo</h1>
          <p class="lead">
            Alturas, escritorios elevables, sillas y brazos de monitor explicados con centímetros, no con adjetivos.
            Para que compres una vez y aciertes.
          </p>
          <a class="hero-cta" href="#calculadora">Calcula la altura de tu escritorio</a>
        </div>
        <picture class="hero-img">
          <source
            type="image/webp"
            srcset="/img/portada-teletrabajo-640.webp 640w, /img/portada-teletrabajo-1024.webp 1024w, /img/portada-teletrabajo-1536.webp 1536w"
            sizes="(max-width: 820px) 62vw, 560px"
          />
          <img
            src="/img/portada-teletrabajo-1024.jpg"
            alt="Persona teletrabajando en casa sentada en una silla ergonómica con la espalda apoyada, los pies en el suelo y el monitor a la altura de los ojos"
            width="1536"
            height="1024"
            fetchpriority="high"
          />
        </picture>
      </div>
    </section>

    <section id="calculadora" class="calc-band">
      <div class="wrap">
        <AlturaCalculadora />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div v-for="(c, key) in categories" :key="key" class="topic-block">
          <header class="topic-head">
            <span class="topic-icon"><TopicIcon :name="String(key)" :size="26" /></span>
            <div>
              <h2><NuxtLink :to="`/tema/${key}`">{{ c.name }}</NuxtLink></h2>
              <p class="intro">{{ c.intro }}</p>
            </div>
            <NuxtLink :to="`/tema/${key}`" class="topic-all">Todas las guías de {{ c.name.toLowerCase() }}</NuxtLink>
          </header>
          <GuideGrid :items="byCat(String(key))" />
        </div>
      </div>
    </section>
  </div>
</template>
