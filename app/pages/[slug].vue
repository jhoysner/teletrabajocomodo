<script setup lang="ts">
import { site, categories } from '../../site.config'

const route = useRoute()
const slug = String(route.params.slug)
const { data: doc } = await useFetch(`/api/articulos/${slug}`)
if (!doc.value) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada', fatal: true })

const d = doc.value
const isArticle = d.tipo === 'articulo'
const cat = d.category ? categories[d.category] : undefined
const url = `${site.url}/${d.slug}`
const fmt = (s?: string) =>
  s ? new Date(s + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

useSeoMeta({
  title: d.title,
  description: d.description,
  ogTitle: d.title,
  ogDescription: d.description,
  ogType: isArticle ? 'article' : 'website',
  ogUrl: url,
})

const ld: any[] = []
if (isArticle) {
  ld.push({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: d.title,
    description: d.description,
    inLanguage: 'es-ES',
    datePublished: d.date,
    dateModified: d.updated || d.date,
    author: { '@type': 'Person', name: site.author, url: `${site.url}/sobre-nosotros`, image: `${site.url}/img/autor-400.webp` },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: url,
  })
  ld.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url + '/' },
      { '@type': 'ListItem', position: 2, name: cat?.name, item: `${site.url}/tema/${d.category}` },
      { '@type': 'ListItem', position: 3, name: d.title, item: url },
    ],
  })
}
useHead({
  link: [{ rel: 'canonical', href: url }],
  script: ld.map((x) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(x) })),
})
</script>

<template>
  <article class="wrap">
    <nav v-if="isArticle && cat" class="crumbs" aria-label="Ruta">
      <NuxtLink to="/">Inicio</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink :to="`/tema/${d.category}`" class="topic-chip"><TopicIcon :name="d.category!" :size="16" />{{ cat.name }}</NuxtLink>
    </nav>
    <header class="article-head" :style="isArticle ? '' : 'padding-top: 36px'">
      <h1>{{ d.title }}</h1>
      <p class="lead">{{ d.description }}</p>
      <p v-if="isArticle" class="meta">
        <span>Por <NuxtLink to="/sobre-nosotros">{{ site.author }}</NuxtLink></span>
        <span>Actualizado el <time :datetime="d.updated || d.date">{{ fmt(d.updated || d.date) }}</time></span>
        <span>{{ d.readingMinutes }} min de lectura</span>
      </p>
    </header>

    <div class="article-grid">
      <div>
        <EscritorioSelector v-if="d.tool === 'selector'" class="tool" />
        <AlturaCalculadora v-if="d.tool === 'calculadora'" class="tool" />
        <div class="prose" v-html="d.html" />
        <p v-if="isArticle" class="disclosure">
          Algunos enlaces de esta página llevan a Amazon. En calidad de Afiliado de Amazon, obtengo ingresos por las
          compras adscritas que cumplen los requisitos aplicables. A ti no te cuesta nada más.
        </p>
        <AuthorBox v-if="isArticle" />
        <section v-if="d.related?.length" class="related">
          <h2>Sigue leyendo</h2>
          <GuideGrid :items="d.related" :cols="2" show-topic />
        </section>
      </div>
      <aside v-if="d.toc.length > 2" class="toc" aria-label="En esta guía">
        <p>En esta guía</p>
        <ol>
          <li v-for="h in d.toc" :key="h.id"><a :href="`#${h.id}`">{{ h.text }}</a></li>
        </ol>
      </aside>
    </div>
  </article>
</template>
