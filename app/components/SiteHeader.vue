<script setup lang="ts">
import { site, categories } from '../../site.config'
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <NuxtLink to="/" class="brand">
        <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#18283A" />
          <path d="M6 22h20" stroke="#F2C230" stroke-width="2.5" stroke-linecap="round" />
          <path d="M9 22v-4M13 22v-6M17 22v-4M21 22v-6M25 22v-4" stroke="#F2C230" stroke-width="2" stroke-linecap="round" />
          <path d="M8 11h16" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        </svg>
        {{ site.name }}
      </NuxtLink>
      <nav class="nav" aria-label="Temas">
        <NuxtLink v-for="(c, key) in categories" :key="key" :to="`/tema/${key}`">{{ c.name }}</NuxtLink>
      </nav>
    </div>
  </header>
</template>
