import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { site } from './site.config'

// Todas las páginas de /content se prerenderizan como HTML estático.
const contentDir = resolve(__dirname, 'content')
const slugs = readdirSync(contentDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => '/' + f.replace(/\.md$/, ''))

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  // Estilos incrustados en el HTML: la página se pinta sin esperar a descargar el CSS.
  features: { inlineStyles: true },
  css: [
    '~/assets/fonts.css',
    '~/assets/main.css',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'es-ES' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'alternate', type: 'application/rss+xml', title: 'Teletrabajo Cómodo', href: '/rss.xml' },
        { rel: 'preload', href: '/fonts/archivo.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/source-serif-4.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
      meta: [
        { name: 'theme-color', content: '#18283A' },
        // Verificación del sitio en Pinterest
        { name: 'p:domain_verify', content: 'af709e8a0d65407a8ab538b92cb23a50' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:locale', content: 'es_ES' },
        { property: 'og:image', content: `${site.url}/og.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },

  nitro: {
    // Siempre sitio estático, aunque se compile dentro de Cloudflare (allí Nitro elegiría el modo servidor).
    preset: 'static',
    serverAssets: [{ baseName: 'content', dir: './content' }],
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/rss.xml', '/temas', ...slugs],
      failOnError: true,
    },
  },
})
