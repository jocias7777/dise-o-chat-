<script setup lang="ts">
withDefaults(defineProps<{ title: string, text: string, action?: string, danger?: boolean }>(), { action: 'Confirmar' })
const emit = defineEmits<{ confirm: [], close: [] }>()
</script>

<template>
  <ModalBox :title="title" @close="emit('close')"><p class="text">{{ text }}</p><div class="row end"><button type="button" class="btn" autofocus @click="emit('close')">Cancelar</button><button type="button" class="btn" :class="danger ? 'danger' : 'dark'" @click="emit('confirm')">{{ action }}</button></div></ModalBox>
</template>

<style scoped>.text { color: var(--text); } .end { justify-content: flex-end; }</style>
