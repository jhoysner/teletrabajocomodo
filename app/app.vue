<script setup lang="ts">
import { site } from '../site.config'
useHead({ titleTemplate: (t?: string) => (t ? `${t} | ${site.name}` : site.name) })
</script>

<template>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <SiteHeader />
  <main id="contenido">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
