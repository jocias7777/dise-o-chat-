<script setup lang="ts">
import type { IconName } from '~/data/icons'
import { isoDay } from '~/data/mock'
import type { CalendarEvent, FileItem, TabKey } from '~/types'
definePageMeta({ key: route => String(route.params.id) })
const route = useRoute()
const id = String(route.params.id)
const { state, ui, user, conversation, messagesOf, send, startCall, summary, toast } = useStore()
const conv = computed(() => conversation(id))
const list = computed(() => messagesOf(id))
const thread = computed(() => list.value.find(m => m.id === ui.threadId))
const tabs: { id: TabKey, label: string, icon?: IconName }[] = [{ id: 'conversation', label: 'Conversación' }, { id: 'team', label: 'Equipo' }, { id: 'docs', label: 'Documentos', icon: 'doc' }, { id: 'meetings', label: 'Reuniones', icon: 'calendar' }, { id: 'projects', label: 'Proyectos', icon: 'projects' }]
const tab = computed<TabKey>(() => tabs.find(t => t.id === route.query.tab)?.id ?? 'conversation')
const meetings = computed(() => state.events.filter(e => e.conversationId === id).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)))
const editing = ref<CalendarEvent | 'new' | null>(null)
const scroller = ref<HTMLElement>()

ui.threadId = null
if (conv.value) conv.value.unread = 0
watch(() => list.value.length, (n, old) => {
  if (conv.value) conv.value.unread = 0
  if (n > old) nextTick(() => scroller.value?.scrollTo({ top: scroller.value.scrollHeight, behavior: 'smooth' }))
})
function jump() { if (route.hash) nextTick(() => document.getElementById(route.hash.slice(1))?.scrollIntoView({ block: 'center' })) }
onMounted(jump)
watch(() => route.hash, jump)
function onSend(text: string, files: FileItem[]) { send(id, text, files) }
function favorite() { if (conv.value) { conv.value.favorite = !conv.value.favorite; toast(conv.value.favorite ? 'Agregado a favoritos' : 'Quitado de favoritos') } }
</script>

<template>
  <div v-if="!conv" class="empty">Esta conversación no existe.<NuxtLink class="btn" to="/chat/marketing">Ir a Marketing</NuxtLink></div>
  <template v-else>
    <header class="top">
      <button class="icon-btn burger" aria-label="Abrir menú" @click="ui.sidebar = true"><AppIcon name="menu" /></button>
      <nav class="crumbs" aria-label="Ruta">
        <NuxtLink to="/chat/marketing"><AppIcon name="chat" />Chat</NuxtLink><i>/</i>
        <NuxtLink :to="`/chat/${id}`"><UserAvatar v-if="conv.userId" :avatar="user(conv.userId).avatar" :size="14" /><ChannelBadge v-else :icon="conv.icon" />{{ conv.name }}</NuxtLink><i>/</i>
        <span>{{ tabs.find(t => t.id === tab)?.label }}</span>
      </nav>
      <button class="icon-btn" :class="{ on: conv.favorite }" title="Favorito" aria-label="Favorito" :aria-pressed="conv.favorite" @click="favorite"><AppIcon name="star" /></button>
      <button class="icon-btn" title="Buscar" aria-label="Buscar" @click="ui.search = true"><AppIcon name="search" /></button>
      <button class="icon-btn" title="Iniciar llamada" aria-label="Iniciar llamada" :disabled="Boolean(ui.callId)" @click="startCall(id)"><AppIcon name="video" /></button>
    </header>
    <nav class="tabs" aria-label="Secciones">
      <template v-for="t in tabs" :key="t.id"><i v-if="t.id === 'docs'" class="sep" /><NuxtLink :to="{ path: `/chat/${id}`, query: t.id === 'conversation' ? {} : { tab: t.id } }" class="tab" :class="{ on: tab === t.id }" :aria-current="tab === t.id ? 'page' : undefined"><AppIcon v-if="t.icon" :name="t.icon" />{{ t.label }}</NuxtLink></template>
    </nav>

    <div v-if="tab === 'conversation'" class="talk">
      <section class="stream">
        <div ref="scroller" class="messages">
          <ChatMessage v-for="m in list" :key="m.id" :message="m" :conversation-id="id" />
          <p v-if="!list.length" class="empty">Todavía no hay mensajes. Saluda 👋</p>
        </div>
        <div v-if="ui.catchUp" class="catch card"><header class="row"><AiMark /><b class="grow">Ponte al día en {{ conv.name }}</b><button class="icon-btn" aria-label="Cerrar resumen" @click="ui.catchUp = false"><AppIcon name="close" :size="12" /></button></header><ul><li v-for="(l, i) in summary(id)" :key="i">{{ l }}</li></ul><p class="muted">Resumen de demostración, hecho con los mensajes de ejemplo.</p></div>
        <p class="typing" aria-live="polite">{{ ui.typing[id] ? `${conv.name} está escribiendo…` : '' }}</p>
        <ChatComposer class="write" :placeholder="`Mensaje para ${conv.name}`" @send="onSend" />
      </section>
      <ThreadPanel v-if="thread" :key="thread.id" :message="thread" />
    </div>

    <div v-else class="page-body">
      <div v-if="tab === 'team'" class="tiles"><button v-for="u in conv.memberIds.map(user)" :key="u.id" class="card tile" @click="ui.profileId = u.id"><UserAvatar :avatar="u.avatar" :size="40" :online="u.online" /><span>{{ u.name }}<span class="muted role">{{ u.role }}</span></span></button></div>
      <DocGrid v-else-if="tab === 'docs'" kind="doc" :conversation-id="id" />
      <TaskBoard v-else-if="tab === 'projects'" :conversation-id="id" />
      <div v-else class="tiles"><button class="card tile" @click="editing = 'new'"><AppIcon name="plus" />Nueva reunión</button><button v-for="e in meetings" :key="e.id" class="card tile" @click="editing = e"><AppIcon name="calendar" /><span>{{ e.title }}</span><span class="muted">{{ e.date === isoDay() ? 'Hoy' : e.date }} · {{ e.start }} - {{ e.end }}</span></button></div>
    </div>
    <EventDialog v-if="editing" :event="editing === 'new' ? undefined : editing" :conversation-id="id" @close="editing = null" />
  </template>
</template>

<style scoped>
.top { display: flex; align-items: center; height: 38px; padding: 0 18px 0 22px; flex: none; }
.crumbs { flex: 1; min-width: 0; display: flex; align-items: center; white-space: nowrap; overflow: hidden; } .crumbs a { display: flex; align-items: center; gap: 6px; } .crumbs i { margin: 0 11px; color: var(--mute); font-style: normal; }
.talk { position: relative; flex: 1; min-height: 0; display: flex; } .stream { position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; }
.messages { flex: 1; min-height: 0; overflow-y: auto; padding: 24px 24px 12px; display: flex; flex-direction: column; gap: 27px; } .messages > * { flex: none; }
.write { margin: 0 20px 16px; } .typing { height: 18px; padding: 0 24px; font-size: 12px; line-height: 18px; color: var(--faint); flex: none; }
.catch { position: absolute; left: 20px; right: 20px; bottom: 112px; z-index: 5; max-width: 560px; padding: 10px 14px 12px; background: var(--surface); box-shadow: var(--shadow); } .catch b { font-weight: 520; } .catch ul { display: grid; gap: 6px; margin: 6px 0 8px; padding-left: 16px; list-style: disc; color: var(--text); max-height: 260px; overflow: auto; } .role { display: block; }
@media (max-width: 860px) { .top { padding: 0 8px; } .messages { padding: 20px 12px; } .write { margin: 0 10px 10px; } }
</style>
