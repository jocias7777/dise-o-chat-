<script setup lang="ts">
import { icons, type IconName } from '~/data/icons'

const props = withDefaults(defineProps<{ name: IconName, size?: number }>(), { size: 14 })

const icon = computed(() => icons[props.name])
</script>

<template>
  <svg class="icon" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.650" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="icon.d" />
    <circle v-for="([x, y], i) in icon.dots ?? []" :key="i" :cx="x" :cy="y" r="1.150" fill="currentColor" stroke="none" />
  </svg>
</template>
