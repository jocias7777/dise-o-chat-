<script setup lang="ts">
import type { CalendarEvent } from '~/types'
import { isoDay } from '~/data/mock'
const props = defineProps<{ event?: CalendarEvent, date?: string, conversationId?: string }>()
const emit = defineEmits<{ close: [] }>()
const { state, uid } = useStore()
const asking = ref(false)
const colors = [{ id: 'violet', name: 'Violeta' }, { id: 'blue', name: 'Azul' }, { id: 'green', name: 'Verde' }, { id: 'orange', name: 'Naranja' }]
const form = reactive<CalendarEvent>(props.event ? { ...props.event } : { id: uid(), title: '', date: props.date ?? isoDay(), start: '10:00', end: '10:30', color: 'violet', conversationId: props.conversationId ?? 'marketing' })
const valid = computed(() => Boolean(form.title.trim() && form.date && form.start && form.end > form.start))
function save() {
  if (!valid.value) return
  const i = state.events.findIndex(e => e.id === form.id)
  if (i < 0) state.events.push({ ...form })
  else state.events[i] = { ...form }
  emit('close')
}
function remove() { state.events = state.events.filter(e => e.id !== form.id); emit('close') }
</script>

<template>
  <ModalBox :title="event ? 'Editar reunión' : 'Nueva reunión'" @close="emit('close')">
    <form class="stack" @submit.prevent="save">
      <label class="label">Título<input v-model="form.title" class="field" autofocus></label>
      <label class="label">Fecha<input v-model="form.date" type="date" class="field"></label>
      <div class="row"><label class="label grow">Inicio<input v-model="form.start" type="time" class="field"></label><label class="label grow">Fin<input v-model="form.end" type="time" class="field"></label></div>
      <label class="label">Conversación<select v-model="form.conversationId" class="field"><option v-for="c in state.conversations" :key="c.id" :value="c.id">{{ c.name }}</option></select></label>
      <label class="label">Color<select v-model="form.color" class="field"><option v-for="c in colors" :key="c.id" :value="c.id">{{ c.name }}</option></select></label>
      <div class="row"><button class="btn dark grow" :disabled="!valid">Guardar</button><button v-if="event" type="button" class="btn" @click="asking = true"><AppIcon name="trash" />Eliminar</button></div>
    </form>
    <UiConfirm v-if="asking" title="Eliminar reunión" :text="`“${form.title}” se eliminará.`" action="Eliminar" danger @close="asking = false" @confirm="remove" />
  </ModalBox>
</template>
