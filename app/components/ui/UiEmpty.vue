<script setup lang="ts">
import type { IconName } from '~/data/icons'
withDefaults(defineProps<{ icon?: IconName, title: string, text?: string }>(), { icon: 'inbox', text: '' })
</script>

<template>
  <div class="empty"><AppIcon :name="icon" :size="22" /><p class="title">{{ title }}</p><p v-if="text">{{ text }}</p><slot /></div>
</template>

<style scoped>.title { color: var(--ink); font-weight: 500; }</style>
