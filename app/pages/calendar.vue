<script setup lang="ts">
import { isoDay } from '~/data/mock'
import type { CalendarEvent } from '~/types'
const { state } = useStore()
const route = useRoute()
const start = typeof route.query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(route.query.date) ? new Date(`${route.query.date}T12:00`) : new Date()
const month = ref(new Date(start.getFullYear(), start.getMonth(), 1))
const names = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const title = computed(() => { const t = month.value.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1) })
const editing = ref<{ event?: CalendarEvent, date?: string } | null>(null)
const days = computed(() => {
  const y = month.value.getFullYear(), m = month.value.getMonth()
  const lead = (month.value.getDay() + 6) % 7
  const total = Math.ceil((lead + new Date(y, m + 1, 0).getDate()) / 7) * 7
  return Array.from({ length: total }, (_, i) => {
    const d = new Date(y, m, i - lead + 1)
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    return { iso, day: d.getDate(), out: d.getMonth() !== m, events: state.events.filter(e => e.date === iso).sort((a, b) => a.start.localeCompare(b.start)) }
  })
})
function move(n: number) { month.value = new Date(month.value.getFullYear(), month.value.getMonth() + n, 1) }
function now() { const d = new Date(); month.value = new Date(d.getFullYear(), d.getMonth(), 1) }
</script>

<template>
  <PageHeader icon="calendar" :title="title">
    <button class="icon-btn" aria-label="Mes anterior" @click="move(-1)"><AppIcon name="left" /></button><button class="btn" @click="now">Hoy</button><button class="icon-btn" aria-label="Mes siguiente" @click="move(1)"><AppIcon name="right" /></button><button class="btn dark" @click="editing = {}"><AppIcon name="plus" :size="11" />Nueva</button>
  </PageHeader>
  <div class="page-body"><div class="cal">
    <span v-for="n in names" :key="n" class="muted dow">{{ n }}</span>
    <div v-for="d in days" :key="d.iso" class="day" :class="{ out: d.out, now: d.iso === isoDay() }" @click.self="editing = { date: d.iso }"><button class="num" :aria-label="`Nueva reunión el ${d.iso}`" @click="editing = { date: d.iso }">{{ d.day }}</button><button v-for="e in d.events" :key="e.id" class="ev truncate" :class="e.color" :title="e.title" @click="editing = { event: e }">{{ e.start }} {{ e.title }}</button></div>
  </div></div>
  <EventDialog v-if="editing" :event="editing.event" :date="editing.date" @close="editing = null" />
</template>

<style scoped>
.cal { display: grid; grid-template-columns: repeat(7, minmax(84px, 1fr)); grid-template-rows: 24px; grid-auto-rows: minmax(82px, 1fr); min-height: 100%; gap: 5px; } .dow { padding-left: 8px; }
.day { display: flex; flex-direction: column; gap: 3px; padding: 5px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); cursor: pointer; min-width: 0; } .day:hover { border-color: var(--line-3); } .out { opacity: .45; } .num { width: 20px; height: 20px; border-radius: 50%; text-align: center; font-size: 12px; } .now .num { background: var(--pink); color: var(--on-dark); }
.ev { flex: none; padding: 1px 6px; border-radius: 6px; font-size: 12px; line-height: 17px; } .violet { background: var(--violet-bg); color: var(--violet-text); } .blue { background: var(--blue-bg); color: var(--blue-text); } .green { background: var(--green-bg); color: var(--green-text); } .orange { background: var(--orange-bg); color: var(--orange-text); }
</style>
