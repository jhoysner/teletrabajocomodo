<script setup lang="ts">
const altura = ref(172)
const min = 150
const max = 205

const m = computed(() => medidas(altura.value))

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
      <div><strong>{{ m.asiento }} cm</strong><span>altura del asiento de la silla</span></div>
      <div><strong>{{ m.sentado }} cm</strong><span>escritorio trabajando sentado</span></div>
      <div><strong>{{ m.dePie }} cm</strong><span>escritorio trabajando de pie</span></div>
    </div>
    <dl class="calc-extra" aria-live="polite">
      <div><dt>Borde superior de la pantalla, sentado</dt><dd>{{ m.pantallaSentado }} cm del suelo</dd></div>
      <div>
        <dt>Si compras un escritorio elevable, que vaya de</dt>
        <dd>{{ m.rangoMin }} a {{ m.rangoMax }} cm <span class="tramos">{{ m.tresTramos ? 'patas de 3 tramos' : 'basta con 2 tramos' }}</span></dd>
      </div>
    </dl>
    <p class="note">
      Valores orientativos (±2 cm). Afínalos con la regla de los codos a 90°:
      <NuxtLink to="/altura-escritorio-segun-estatura">tabla completa por estatura</NuxtLink> ·
      <NuxtLink to="/como-elegir-escritorio-elevable">qué escritorio elevable necesitas</NuxtLink>.
    </p>
    </div>
  </section>
</template>
