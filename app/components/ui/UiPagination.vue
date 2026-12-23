<script setup lang="ts">
const page = defineModel<number>({ required: true })
const props = withDefaults(defineProps<{ total: number, perPage?: number }>(), { perPage: 10 })
const pages = computed(() => Math.max(1, Math.ceil(props.total / props.perPage)))
</script>

<template>
  <nav class="row" aria-label="Páginas"><span class="muted grow">{{ total ? (page - 1) * perPage + 1 : 0 }}–{{ Math.min(page * perPage, total) }} de {{ total }}</span><button class="icon-btn" aria-label="Página anterior" :disabled="page <= 1" @click="page--"><AppIcon name="left" /></button><span class="muted">{{ page }} / {{ pages }}</span><button class="icon-btn" aria-label="Página siguiente" :disabled="page >= pages" @click="page++"><AppIcon name="right" /></button></nav>
</template>
