<script setup lang="ts">
import { site } from '../../site.config'

// Calculador: a partir de la estatura, lo que irá encima y el uso, dice qué rango, carga y tipo de escritorio buscar.
const altura = ref(172)
const monitores = ref(1)
const tamano = ref(27)
const portatil = ref(true)
const torre = ref(false)
const brazo = ref(false)
const ancho = ref(140)
const material = ref<'aglomerado' | 'maciza'>('aglomerado')
const uso = ref<'alternar' | 'fijo'>('alternar')

const pesoMonitor: Record<number, number> = { 24: 3.5, 27: 5, 34: 8 }
const fondo = computed(() => (ancho.value <= 120 ? 60 : ancho.value <= 140 ? 70 : 80))
// kg por m²: aglomerado de 25 mm unos 18; madera maciza de 30 mm unos 26.
const pesoTablero = computed(() => Math.round(((ancho.value * fondo.value) / 10000) * (material.value === 'maciza' ? 26 : 18)))

const m = computed(() => medidas(altura.value))
const carga = computed(() => {
  let kg = monitores.value * pesoMonitor[tamano.value] + 3 // accesorios
  if (portatil.value) kg += 2
  if (torre.value) kg += 10
  if (brazo.value && monitores.value > 0) kg += monitores.value > 1 ? 5 : 3
  return Math.round(kg + pesoTablero.value)
})
const cargaMin = computed(() => Math.ceil((carga.value * 1.3) / 5) * 5)

const dosMotores = computed(() => carga.value >= 40 || ancho.value >= 150 || m.value.tresTramos)
const tipo = computed(() =>
  uso.value === 'fijo' && cargaMin.value <= 70
    ? { t: 'Manivela o eléctrico', d: 'Si lo vas a ajustar una vez y dejarlo, uno de manivela es más barato y suficiente.' }
    : { t: 'Eléctrico con memorias', d: 'Para alternar a diario, que cambiar de altura sea pulsar un botón.' },
)

// Modelos de referencia (datos de ficha y reseñas publicadas; ver la guía).
const modelos = [
  { n: 'Flexispot EG1', motores: 1, min: 71, max: 121, kg: 50, q: 'Flexispot EG1' },
  { n: 'Flexispot EF1', motores: 1, min: 71, max: 121, kg: 70, q: 'Flexispot EF1' },
  { n: 'Flexispot E5', motores: 2, min: 60, max: 125, kg: 100, q: 'Flexispot E5' },
  { n: 'Flexispot E7', motores: 2, min: 58, max: 125, kg: 125, q: 'Flexispot E7' },
  { n: 'Flexispot E7 Pro', motores: 2, min: 63.5, max: 129, kg: 160, q: 'Flexispot E7 Pro' },
]
const encajan = computed(() =>
  modelos.filter((x) => x.min <= m.value.rangoMin && x.max >= m.value.rangoMax && x.kg >= cargaMin.value),
)
const amz = (q: string) => {
  const u = new URL('https://www.amazon.es/s')
  u.searchParams.set('k', q)
  if (site.amazonTag) u.searchParams.set('tag', site.amazonTag)
  return u.toString()
}
</script>

<template>
  <section class="calc selector" aria-labelledby="sel-t">
    <h2 id="sel-t">¿Qué escritorio elevable necesitas?</h2>
    <p class="sel-sub">Responde cinco preguntas y te decimos qué cifras buscar en la ficha.</p>

    <div class="sel-grid">
      <fieldset>
        <legend>1. Tu estatura</legend>
        <div class="row">
          <input id="sel-h" v-model.number="altura" type="range" min="150" max="205" step="1" aria-label="Estatura" />
          <output class="val" for="sel-h">{{ altura }} cm</output>
        </div>
      </fieldset>

      <fieldset>
        <legend>2. Monitores</legend>
        <div class="chips">
          <label v-for="n in [0, 1, 2, 3]" :key="n"><input v-model.number="monitores" type="radio" :value="n" name="mon" /><span>{{ n }}</span></label>
        </div>
        <div v-if="monitores > 0" class="chips">
          <label v-for="s in [24, 27, 34]" :key="s"><input v-model.number="tamano" type="radio" :value="s" name="tam" /><span>{{ s }}"</span></label>
        </div>
      </fieldset>

      <fieldset>
        <legend>3. También encima</legend>
        <label class="chk"><input v-model="portatil" type="checkbox" /> Portátil</label>
        <label class="chk"><input v-model="torre" type="checkbox" /> PC de torre</label>
        <label class="chk"><input v-model="brazo" type="checkbox" :disabled="monitores === 0" /> Brazo de monitor</label>
      </fieldset>

      <fieldset>
        <legend>4. Tablero</legend>
        <div class="chips">
          <label v-for="a in [100, 120, 140, 160, 180]" :key="a"><input v-model.number="ancho" type="radio" :value="a" name="ancho" /><span>{{ a }} cm</span></label>
        </div>
        <div class="chips">
          <label><input v-model="material" type="radio" value="aglomerado" name="mat" /><span>Aglomerado</span></label>
          <label><input v-model="material" type="radio" value="maciza" name="mat" /><span>Madera maciza</span></label>
        </div>
      </fieldset>

      <fieldset>
        <legend>5. Cómo lo usarás</legend>
        <div class="chips">
          <label><input v-model="uso" type="radio" value="alternar" name="uso" /><span>Alternar a diario</span></label>
          <label><input v-model="uso" type="radio" value="fijo" name="uso" /><span>Ajustar una vez</span></label>
        </div>
      </fieldset>
    </div>

    <div class="sel-out" aria-live="polite">
      <div class="results sel-results">
        <div><strong>{{ m.rangoMin }}-{{ m.rangoMax }} cm</strong><span>rango de altura que necesitas</span></div>
        <div><strong>≥ {{ cargaMin }} kg</strong><span>carga mínima (llevas unos {{ carga }} kg, {{ pesoTablero }} de tablero)</span></div>
        <div><strong>{{ dosMotores ? '2 motores' : '1 motor' }}</strong><span>{{ m.tresTramos ? 'con patas de 3 tramos' : 'patas de 2 tramos' }}</span></div>
      </div>
      <p class="sel-tipo"><b>{{ tipo.t }}.</b> {{ tipo.d }}</p>
      <div class="sel-models">
        <p class="sel-mt">Modelos de referencia que cumplen esas cifras</p>
        <ul v-if="encajan.length">
          <li v-for="x in encajan" :key="x.n">
            <a :href="amz(x.q)" rel="sponsored nofollow noopener" target="_blank">{{ x.n }}</a>
            <span>{{ x.motores }} motor{{ x.motores > 1 ? 'es' : '' }} · {{ String(x.min).replace('.', ',') }}-{{ x.max }} cm · {{ x.kg }} kg</span>
          </li>
        </ul>
        <p v-else class="sel-none">Ninguno de los modelos de la tabla llega a esas cifras: busca uno de dos motores con más rango o carga, o reparte el peso (por ejemplo, el PC debajo).</p>
      </div>
    </div>
  </section>
</template>
