<script setup lang="ts">
import { site, categories } from '../../site.config'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap cols">
      <div>
        <p class="title">{{ site.name }}</p>
        <p class="small">
          Guías para montar tu puesto de teletrabajo con medidas reales. En calidad de Afiliado de Amazon,
          obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.
        </p>
      </div>
      <div>
        <p class="title">Temas</p>
        <ul>
          <li v-for="(c, key) in categories" :key="key"><NuxtLink :to="`/tema/${key}`">{{ c.name }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="title">El sitio</p>
        <ul>
          <li><NuxtLink to="/sobre-nosotros">Quién escribe</NuxtLink></li>
          <li><NuxtLink to="/contacto">Contacto</NuxtLink></li>
          <li><NuxtLink to="/aviso-legal">Aviso legal</NuxtLink></li>
          <li><NuxtLink to="/politica-de-privacidad">Privacidad</NuxtLink></li>
          <li><NuxtLink to="/politica-de-cookies">Cookies</NuxtLink></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
