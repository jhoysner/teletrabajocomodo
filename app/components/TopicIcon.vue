<script setup lang="ts">
// Iconos de línea propios para cada tema (mismo trazo y tamaño).
defineProps<{ name: string; size?: number }>()
</script>

<template>
  <svg
    :width="size || 24"
    :height="size || 24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'escritorios'">
      <path d="M3 9h18" /><path d="M6 9v11M18 9v11" /><path d="M4 20h4M16 20h4" /><path d="M10 4h4v5h-4z" />
    </template>
    <template v-else-if="name === 'sillas'">
      <path d="M8 3c-1 3 0 7 0 9" /><path d="M8 12h9" /><path d="M12 12v5" /><path d="M7 20l5-3 5 3" /><path d="M16 9v3" />
    </template>
    <template v-else-if="name === 'monitores'">
      <rect x="3" y="4" width="13" height="9" rx="1" /><path d="M9.5 13v3" /><path d="M16 8h3l2 4" /><path d="M6 20h7M9.5 16v4" />
    </template>
    <template v-else>
      <path d="M3 17l14-14 4 4-14 14z" /><path d="M7 13l2 2M10 10l2 2M13 7l2 2" />
    </template>
  </svg>
</template>
