<script setup lang="ts">
defineProps<{ label: string, error?: string, hint?: string }>()
</script>

<template>
  <label class="label">
    <span>{{ label }}</span><slot :invalid="Boolean(error)" />
    <span v-if="error" class="error" role="alert">{{ error }}</span><span v-else-if="hint" class="hint">{{ hint }}</span>
  </label>
</template>

<style scoped>
.error, .hint { font-size: 12px; line-height: 16px; } .error { color: var(--red-text); } .hint { color: var(--soft); }
</style>
