<script setup lang="ts">
const on = defineModel<boolean>({ required: true })
defineProps<{ label: string, disabled?: boolean }>()
</script>

<template>
  <button type="button" role="switch" class="switch" :aria-checked="on" :disabled="disabled" @click="on = !on"><i /><span>{{ label }}</span></button>
</template>

<style scoped>
.switch { display: inline-flex; align-items: center; gap: 8px; } i { position: relative; width: 30px; height: 18px; border-radius: 9px; background: var(--line-3); transition: background .15s; }
i::after { content: ''; position: absolute; left: 2px; top: 2px; width: 14px; height: 14px; border-radius: 50%; background: var(--surface); box-shadow: var(--shadow-2); transition: transform .15s; }
[aria-checked=true] i { background: var(--dark); } [aria-checked=true] i::after { transform: translateX(12px); }
</style>
