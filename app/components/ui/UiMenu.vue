<script setup lang="ts">
import type { IconName } from '~/data/icons'
export interface MenuItem { label: string, icon?: IconName, danger?: boolean, disabled?: boolean, action: () => void }
withDefaults(defineProps<{ items: MenuItem[], label?: string, icon?: IconName }>(), { label: 'Más acciones', icon: 'more' })
const id = useId()
const trigger = ref<HTMLElement>()
const menu = ref<HTMLElement>()
const pos = ref({ left: '0px', top: '0px' })
function toggled(e: Event) {
  if ((e as ToggleEvent).newState !== 'open' || !trigger.value || !menu.value) return
  const t = trigger.value.getBoundingClientRect(), m = menu.value.getBoundingClientRect()
  const top = t.bottom + 4 + m.height > innerHeight ? t.top - m.height - 4 : t.bottom + 4
  pos.value = { left: `${Math.max(8, Math.min(t.right - m.width, innerWidth - m.width - 8))}px`, top: `${Math.max(8, top)}px` }
  menu.value.querySelector<HTMLElement>('button:not(:disabled)')?.focus()
}
function move(step: number) {
  const all = [...menu.value?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? []]
  all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length]?.focus()
}
function run(item: MenuItem) { menu.value?.hidePopover(); item.action() }
</script>

<template>
  <span class="wrap" @click.stop>
    <button ref="trigger" type="button" class="icon-btn" :popovertarget="id" :aria-label="label" :title="label"><AppIcon :name="icon" /></button>
    <span :id="id" ref="menu" popover="auto" role="menu" class="menu" :style="pos" @toggle="toggled" @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)">
      <button v-for="i in items" :key="i.label" type="button" role="menuitem" class="opt" :class="{ danger: i.danger }" :disabled="i.disabled" @click="run(i)"><AppIcon v-if="i.icon" :name="i.icon" />{{ i.label }}</button>
    </span>
  </span>
</template>

<style scoped>
.wrap { display: inline-flex; } .menu { position: fixed; inset: auto; margin: 0; min-width: 170px; padding: 5px; border: 1px solid var(--line-2); border-radius: 12px; background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
.opt { display: flex; align-items: center; gap: 8px; width: 100%; height: 30px; padding: 0 8px; border-radius: 8px; } .opt:hover:not(:disabled), .opt:focus-visible { background: var(--hover); } .danger { color: var(--red-text); }
</style>
