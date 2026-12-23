<script setup lang="ts">
import type { Task, TaskStatus } from '~/types'
const props = defineProps<{ conversationId?: string }>()
const { state, user, users, uid, conversation } = useStore()
const cols: { id: TaskStatus, name: string, color: string }[] = [{ id: 'todo', name: 'Por hacer', color: 'var(--mute)' }, { id: 'progress', name: 'En proceso', color: 'var(--blue)' }, { id: 'review', name: 'En revisión', color: 'var(--orange)' }, { id: 'done', name: 'Terminado', color: 'var(--green)' }]
const list = computed(() => state.tasks.filter(t => !props.conversationId || t.conversationId === props.conversationId))
const dragging = ref<string | null>(null)
const over = ref<TaskStatus | null>(null)
const editing = ref<Task | null>(null)
const isNew = ref(false)
const asking = ref(false)
function drop(status: TaskStatus) { const t = state.tasks.find(x => x.id === dragging.value); if (t) t.status = status; dragging.value = over.value = null }
function add(status: TaskStatus) { isNew.value = true; editing.value = { id: uid(), title: '', status, label: 'General', assigneeId: 'me', due: '30 may', conversationId: props.conversationId ?? 'marketing' } }
function open(t: Task) { isNew.value = false; editing.value = { ...t } }
function save() {
  const t = editing.value
  if (!t?.title.trim()) return
  const i = state.tasks.findIndex(x => x.id === t.id)
  if (i < 0) state.tasks.push(t)
  else state.tasks[i] = t
  editing.value = null
}
function remove() { state.tasks = state.tasks.filter(t => t.id !== editing.value?.id); editing.value = null; asking.value = false }
</script>

<template>
  <div class="board">
    <section v-for="c in cols" :key="c.id" class="col" :class="{ over: over === c.id }" @dragover.prevent="over = c.id" @drop.prevent="drop(c.id)">
      <header class="row"><i :style="{ background: c.color }" /><span class="grow">{{ c.name }} <span class="muted">{{ list.filter(t => t.status === c.id).length }}</span></span><button class="icon-btn" :aria-label="`Agregar tarea en ${c.name}`" @click="add(c.id)"><AppIcon name="plus" :size="12" /></button></header>
      <button v-for="t in list.filter(x => x.status === c.id)" :key="t.id" class="card tile" draggable="true" @dragstart="dragging = t.id" @dragend="dragging = over = null" @click="open(t)">
        <span>{{ t.title }}</span><span class="row"><UserAvatar :avatar="user(t.assigneeId).avatar" :size="18" /><span class="muted grow truncate">{{ conversationId ? t.label : conversation(t.conversationId)?.name }}</span><span class="muted">{{ t.due }}</span></span>
      </button>
    </section>
    <ModalBox v-if="editing" :title="isNew ? 'Nueva tarea' : 'Editar tarea'" @close="editing = null">
      <form class="stack" @submit.prevent="save">
        <label class="label">Título<input v-model="editing.title" class="field" autofocus></label>
        <label class="label">Estado<select v-model="editing.status" class="field"><option v-for="c in cols" :key="c.id" :value="c.id">{{ c.name }}</option></select></label>
        <label class="label">Responsable<select v-model="editing.assigneeId" class="field"><option v-for="u in users" :key="u.id" :value="u.id">{{ u.name }}</option></select></label>
        <div class="row"><label class="label grow">Etiqueta<input v-model="editing.label" class="field"></label><label class="label grow">Fecha límite<input v-model="editing.due" class="field"></label></div>
        <div class="row"><button class="btn dark grow" :disabled="!editing.title.trim()">Guardar</button><button v-if="!isNew" type="button" class="btn" @click="asking = true"><AppIcon name="trash" />Eliminar</button></div>
      </form>
      <UiConfirm v-if="asking" title="Eliminar tarea" :text="`“${editing.title}” se eliminará.`" action="Eliminar" danger @close="asking = false" @confirm="remove" />
    </ModalBox>
  </div>
</template>

<style scoped>
.board { display: grid; grid-template-columns: repeat(4, minmax(190px, 1fr)); gap: 12px; align-items: start; overflow-x: auto; }
.col { display: grid; gap: 8px; padding: 8px; border-radius: 14px; background: var(--surface-4); min-height: 160px; align-content: start; } .col.over { box-shadow: inset 0 0 0 2px var(--focus); } .col header { padding-left: 6px; } i { width: 7px; height: 7px; border-radius: 50%; } .tile { background: var(--surface); padding: 11px; }
</style>
