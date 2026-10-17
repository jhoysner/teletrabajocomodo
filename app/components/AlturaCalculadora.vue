<script setup lang="ts">
const altura = ref(172)
const min = 150
const max = 205

// Estimaciones antropométricas habituales (±2 cm). Se ajustan comprobando codos a 90°.
const asiento = computed(() => Math.round(altura.value * 0.25 + 1))
const sentado = computed(() => Math.round(altura.value * 0.415))
const dePie = computed(() => Math.round(altura.value * 0.63))

const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i)
const pos = computed(() => ((altura.value - min) / (max - min)) * 100)
</script>

<template>
  <section class="calc" aria-labelledby="calc-t">
    <div class="calc-in">
    <h2 id="calc-t">¿A qué altura va tu escritorio?</h2>
    <label for="estatura">Tu estatura</label>
    <div class="row">
      <input id="estatura" v-model.number="altura" type="range" :min="min" :max="max" step="1" />
      <output class="val" for="estatura">{{ altura }} cm</output>
    </div>

    <div class="ruler" aria-hidden="true">
      <div class="ruler-in">
      <svg viewBox="0 0 100 26" preserveAspectRatio="none">
        <line
          v-for="t in ticks"
          :key="t"
          :x1="((t - min) / (max - min)) * 100"
          :x2="((t - min) / (max - min)) * 100"
          y1="0"
          :y2="t % 10 === 0 ? 14 : t % 5 === 0 ? 10 : 6"
          stroke="#18283A"
          stroke-width="0.25"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <span class="mark" :style="{ left: `${pos}%` }" />
      </div>
    </div>

    </div>
    <div class="calc-out">
    <div class="results" aria-live="polite">
      <div><strong>{{ asiento }} cm</strong><span>altura del asiento de la silla</span></div>
      <div><strong>{{ sentado }} cm</strong><span>escritorio trabajando sentado</span></div>
      <div><strong>{{ dePie }} cm</strong><span>escritorio trabajando de pie</span></div>
    </div>
    <p class="note">
      Son valores orientativos (±2 cm). Afínalos con la regla de los codos a 90°:
      <NuxtLink to="/altura-escritorio-segun-estatura">tabla completa por estatura</NuxtLink>.
    </p>
    </div>
  </section>
</template>
