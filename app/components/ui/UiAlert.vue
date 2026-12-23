<script setup lang="ts">
import type { IconName } from '~/data/icons'
type Tone = 'info' | 'success' | 'warning' | 'error'
const props = withDefaults(defineProps<{ tone?: Tone, title?: string, closable?: boolean }>(), { tone: 'info', title: '' })
const emit = defineEmits<{ close: [] }>()
const icons: Record<Tone, IconName> = { info: 'info', success: 'check', warning: 'warning', error: 'warning' }
</script>

<template>
  <div class="alert" :class="tone" :role="props.tone === 'error' ? 'alert' : 'status'">
    <AppIcon :name="icons[tone]" class="mark" /><div class="grow"><b v-if="title">{{ title }}</b><div><slot /></div></div><slot name="action" />
    <button v-if="closable" class="x" aria-label="Cerrar" @click="emit('close')"><AppIcon name="close" :size="10" /></button>
  </div>
</template>

<style scoped>
.alert { display: flex; gap: 9px; padding: 10px 12px; border-radius: 10px; font-size: 13px; } .mark { margin-top: 3px; } b { font-weight: 550; } .x { align-self: flex-start; padding: 5px; }
.info { background: var(--violet-bg); color: var(--violet-text); } .success { background: var(--green-bg); color: var(--green-text); } .warning { background: var(--orange-bg); color: var(--orange-text); } .error { background: var(--red-bg); color: var(--red-text); }
</style>
