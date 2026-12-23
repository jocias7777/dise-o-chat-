<script setup lang="ts" generic="T extends { id: string }">
export interface TableColumn { key: string, label: string, align?: 'left' | 'right', width?: string, sortable?: boolean }
const props = withDefaults(defineProps<{ columns: TableColumn[], rows: T[], loading?: boolean, clickable?: boolean, emptyTitle?: string, emptyText?: string }>(), { emptyTitle: 'Todavía no hay nada', emptyText: '' })
const emit = defineEmits<{ open: [row: T] }>()
defineSlots<{ [name: string]: (p: { row: T }) => unknown }>()
const sort = ref<{ key: string, dir: 1 | -1 } | null>(null)
const value = (row: T, key: string) => (row as Record<string, unknown>)[key]
const sorted = computed(() => {
  const s = sort.value
  if (!s) return props.rows
  return [...props.rows].sort((a, b) => {
    const x = value(a, s.key), y = value(b, s.key)
    return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), undefined, { numeric: true })) * s.dir
  })
})
function toggle(key: string) { sort.value = sort.value?.key !== key ? { key, dir: 1 } : sort.value.dir === 1 ? { key, dir: -1 } : null }
const aria = (key: string) => sort.value?.key !== key ? 'none' : sort.value.dir === 1 ? 'ascending' : 'descending'
</script>

<template>
  <div class="card box">
    <table>
      <thead><tr><th v-for="c in columns" :key="c.key" :class="c.align" :style="{ width: c.width }" :aria-sort="c.sortable ? aria(c.key) : undefined"><button v-if="c.sortable" type="button" class="sort" @click="toggle(c.key)">{{ c.label }}<AppIcon v-if="sort?.key === c.key" :name="sort.dir === 1 ? 'up' : 'down'" :size="9" /></button><template v-else>{{ c.label }}</template></th></tr></thead>
      <tbody v-if="loading"><tr v-for="n in 4" :key="n"><td v-for="c in columns" :key="c.key"><UiSkeleton /></td></tr></tbody>
      <tbody v-else><tr v-for="r in sorted" :key="r.id" :class="{ clickable }" :tabindex="clickable ? 0 : undefined" @click="clickable && emit('open', r)" @keydown.enter.self="clickable && emit('open', r)"><td v-for="c in columns" :key="c.key" :class="c.align"><slot :name="c.key" :row="r">{{ value(r, c.key) }}</slot></td></tr></tbody>
    </table>
    <UiEmpty v-if="!loading && !rows.length" :title="emptyTitle" :text="emptyText" />
  </div>
</template>

<style scoped>
.box { overflow-x: auto; } table { width: 100%; border-collapse: collapse; } th { height: 36px; padding: 0 14px; text-align: left; font-size: 13px; font-weight: 450; color: var(--title); white-space: nowrap; }
td { height: 44px; padding: 6px 14px; border-top: 1px solid var(--line); } .right { text-align: right; } .sort { display: inline-flex; align-items: center; gap: 5px; } .sort:hover { color: var(--ink); } .clickable { cursor: pointer; } .clickable:hover { background: var(--surface-4); }
</style>
