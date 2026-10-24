<script setup lang="ts">
import { site } from '../../site.config'
</script>

<template>
  <aside class="author" aria-label="Sobre el autor">
    <img v-if="site.authorPhoto" :src="site.authorPhoto" :alt="site.author" class="author-photo" width="72" height="72" loading="lazy" />
    <span v-else class="author-photo author-initials" aria-hidden="true">JC</span>
    <div>
      <p class="author-name">Escrito por <NuxtLink to="/sobre-nosotros">{{ site.author }}</NuxtLink></p>
      <p class="author-bio">{{ site.authorBio }}</p>
    </div>
  </aside>
</template>
