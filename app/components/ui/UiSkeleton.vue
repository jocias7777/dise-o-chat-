<script setup lang="ts">
withDefaults(defineProps<{ lines?: number }>(), { lines: 1 })
</script>

<template><span class="skeleton" role="status" aria-label="Cargando"><i v-for="n in lines" :key="n" /></span></template>

<style scoped>
.skeleton { display: grid; gap: 8px; } i { height: 12px; border-radius: 6px; background: var(--active); animation: pulse 1.2s ease-in-out infinite alternate; } i:last-child:not(:first-child) { width: 60%; } @keyframes pulse { to { opacity: .45; } }
</style>
