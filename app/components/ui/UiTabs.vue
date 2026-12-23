<script setup lang="ts" generic="T extends string">
import type { IconName } from '~/data/icons'
const model = defineModel<T>({ required: true })
const props = defineProps<{ items: { id: T, label: string, icon?: IconName }[], label: string }>()
const root = ref<HTMLElement>()
function move(step: number) {
  const i = props.items.findIndex(t => t.id === model.value)
  const next = props.items[(i + step + props.items.length) % props.items.length]
  if (!next) return
  model.value = next.id
  nextTick(() => root.value?.querySelector<HTMLElement>('[aria-selected=true]')?.focus())
}
</script>

<template>
  <div ref="root" class="tabs" role="tablist" :aria-label="label" @keydown.right.prevent="move(1)" @keydown.left.prevent="move(-1)">
    <button v-for="t in items" :key="t.id" type="button" role="tab" class="tab" :class="{ on: model === t.id }" :aria-selected="model === t.id" :tabindex="model === t.id ? 0 : -1" @click="model = t.id"><AppIcon v-if="t.icon" :name="t.icon" />{{ t.label }}</button>
  </div>
</template>
