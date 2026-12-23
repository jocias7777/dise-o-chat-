<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'gray' | 'violet' | 'blue' | 'green' | 'orange' | 'red' }>(), { tone: 'gray' })
</script>

<template><span class="status" :class="tone"><slot /></span></template>

<style scoped>
.status { display: inline-flex; align-items: center; height: 20px; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 500; white-space: nowrap; }
.gray { background: var(--gray-bg); color: var(--gray-text); } .violet { background: var(--violet-bg); color: var(--violet-text); } .blue { background: var(--blue-bg); color: var(--blue-text); }
.green { background: var(--green-bg); color: var(--green-text); } .orange { background: var(--orange-bg); color: var(--orange-text); } .red { background: var(--red-bg); color: var(--red-text); }
</style>
