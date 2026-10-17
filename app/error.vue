<script setup lang="ts">
defineProps<{ error: { statusCode: number } }>()
</script>

<template>
  <div>
    <SiteHeader />
    <main class="wrap" style="padding-block: 64px">
      <h1 style="font-size: 2.6rem">{{ error.statusCode === 404 ? 'Esta página no existe' : 'Algo falló al cargar la página' }}</h1>
      <p style="font-family: var(--serif); font-size: 1.15rem; margin-top: 16px">
        Puede que el enlace esté mal escrito o que la guía haya cambiado de dirección.
        <NuxtLink to="/temas">Ver todas las guías</NuxtLink>.
      </p>
    </main>
    <SiteFooter />
  </div>
</template>
