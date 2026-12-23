<script setup lang="ts">
defineProps<{ title: string }>()
const emit = defineEmits<{ close: [] }>()
const box = ref<HTMLDialogElement>()
onMounted(() => box.value?.showModal())
</script>

<template>
  <dialog ref="box" class="modal" :aria-label="title" @cancel.prevent="emit('close')" @mousedown.self="emit('close')">
    <div class="inner">
      <header class="row"><h2 class="grow">{{ title }}</h2><button type="button" class="icon-btn" aria-label="Cerrar" @click="emit('close')"><AppIcon name="close" :size="12" /></button></header>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
.modal { width: min(420px, calc(100vw - 24px)); padding: 0; border: 1px solid var(--line-2); border-radius: 16px; box-shadow: var(--shadow); color: inherit; background: var(--surface); }
.modal::backdrop { background: var(--scrim); backdrop-filter: blur(2px); }
.inner { display: grid; gap: 14px; padding: 14px 16px 16px; }
h2 { font-size: 15px; font-weight: 550; }
</style>
