<script setup lang="ts">
import type { IconName } from '~/data/icons'
defineProps<{ icon: IconName, title: string }>()
const { ui } = useStore()
</script>

<template>
  <header class="page-head">
    <button class="icon-btn burger" aria-label="Abrir menú" @click="ui.sidebar = true"><AppIcon name="menu" /></button>
    <AppIcon :name="icon" /><h1 class="truncate grow">{{ title }}</h1><slot />
  </header>
</template>

<style>
.page-head { display: flex; align-items: center; gap: 6px; min-height: 48px; padding: 8px 22px; border-bottom: 1px solid var(--line); flex: none; }
@media (max-width: 860px) { .page-head { padding: 8px 12px; } }
</style>
