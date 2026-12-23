<script setup lang="ts">
import type { AvatarKey } from '~/types'
defineProps<{ avatars: AvatarKey[] }>()
</script>

<template>
  <span class="group"><UserAvatar v-for="(a, i) in avatars" :key="i" :avatar="a" :size="20" /></span>
</template>

<style scoped>
.group { display: inline-flex; flex: none; }
.group > * + * { margin-left: -8px; }
</style>
