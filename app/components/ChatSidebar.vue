<script setup lang="ts">
import type { IconName } from '~/data/icons'
import type { Conversation } from '~/types'
const { state, ui, user, unreadNotifications } = useStore()
const route = useRoute()
type Filter = 'unread' | 'dms' | 'favorites'
const filter = ref<Filter | null>(null)
const filters: { id: Filter, label: string }[] = [{ id: 'unread', label: 'No leídos' }, { id: 'dms', label: 'Directos' }, { id: 'favorites', label: 'Favoritos' }]
const find = reactive({ dm: null as string | null, channel: null as string | null })

const nav: { icon: IconName, label: string, to: string }[] = [
  { icon: 'notification', label: 'Notificaciones', to: '/notifications' },
  { icon: 'projects', label: 'Proyectos', to: '/projects' },
  { icon: 'mention', label: 'Menciones', to: '/mentions' },
  { icon: 'calendar', label: 'Calendario', to: '/calendar' },
]
function visible(list: Conversation[], query?: string | null) {
  return list.filter(c => (filter.value !== 'unread' || c.unread > 0) && (!query || c.name.toLowerCase().includes(query.toLowerCase())))
}
const favorites = computed(() => visible(state.conversations.filter(c => c.favorite)))
const favDocs = computed(() => filter.value === 'unread' ? [] : state.docs.filter(d => state.favoriteDocs.includes(d.id)))
const dms = computed(() => visible(state.conversations.filter(c => c.kind === 'dm'), find.dm))
const channels = computed(() => visible(state.conversations.filter(c => c.kind === 'channel' && (!c.favorite || find.channel || filter.value === 'unread')), find.channel))
const sections = computed(() => [
  { id: 'dm' as const, title: 'Mensajes directos', list: dms.value, show: filter.value !== 'favorites', add: 'Nuevo mensaje' },
  { id: 'channel' as const, title: 'Canales', list: channels.value, show: !filter.value || filter.value === 'unread', add: 'Nuevo canal' },
])
const active = (id: string) => route.params.id === id && route.path.startsWith('/chat')
function add(id: 'dm' | 'channel') {
  if (id === 'dm') ui.newMessage = true
  else ui.newChannel = true
}
</script>

<template>
  <aside class="side">
    <header class="head">
      <h1>Chat</h1>
      <button class="compose" title="Nuevo mensaje" aria-label="Nuevo mensaje" @click="ui.newMessage = true"><AppIcon name="edit" :size="12.500" /></button>
    </header>
    <div class="filters">
      <button v-for="f in filters" :key="f.id" class="pill" :class="{ on: filter === f.id }" :aria-pressed="filter === f.id" @click="filter = filter === f.id ? null : f.id">{{ f.label }}</button>
    </div>
    <div class="scroll">
      <NuxtLink v-for="n in nav" :key="n.to" :to="n.to" class="item">
        <AppIcon :name="n.icon" /><span class="grow">{{ n.label }}</span>
        <b v-if="n.icon === 'notification' && unreadNotifications" class="badge">{{ unreadNotifications }}</b>
      </NuxtLink>
      <NuxtLink to="/ai" class="item"><AiMark /><span class="magic">Prueba Magic AI</span></NuxtLink>

      <template v-if="filter !== 'dms' && (favorites.length || favDocs.length)">
        <div class="title"><h2>Favoritos</h2></div>
        <NuxtLink v-for="c in favorites" :key="c.id" :to="`/chat/${c.id}`" class="item" :class="{ current: active(c.id) }">
          <UserAvatar v-if="c.userId" :avatar="user(c.userId).avatar" :size="14" /><ChannelBadge v-else :icon="c.icon" />
          <span class="grow truncate">{{ c.name }}</span><span v-if="filter === 'unread'" class="count">{{ c.unread }}</span>
        </NuxtLink>
        <NuxtLink v-for="d in favDocs" :key="d.id" :to="`/docs/${d.id}`" class="item"><AppIcon name="doc" /><span class="grow truncate">{{ d.title }}</span></NuxtLink>
      </template>

      <template v-for="s in sections" :key="s.id">
        <template v-if="s.show">
          <div class="title">
            <h2>{{ s.title }}</h2>
            <button :aria-label="`Buscar en ${s.title}`" @click="find[s.id] = find[s.id] === null ? '' : null"><AppIcon :name="find[s.id] === null ? 'search' : 'close'" /></button>
          </div>
          <input v-if="find[s.id] !== null" v-model="find[s.id]" class="field find" :placeholder="`Buscar en ${s.title.toLowerCase()}`" :aria-label="`Buscar en ${s.title}`" @vue:mounted="($event: any) => $event.el.focus()">
          <NuxtLink v-for="c in s.list" :key="c.id" :to="`/chat/${c.id}`" class="item" :class="{ current: active(c.id) }">
            <UserAvatar v-if="c.userId" :avatar="user(c.userId).avatar" :size="14" /><ChannelBadge v-else :icon="c.icon" />
            <span class="grow truncate">{{ c.name }}</span><span v-if="filter === 'unread'" class="count">{{ c.unread }}</span>
          </NuxtLink>
          <p v-if="!s.list.length" class="muted none">Nada por aquí</p>
          <button class="item new" @click="add(s.id)"><AppIcon name="plus" /><span>{{ s.add }}</span></button>
        </template>
      </template>
    </div>
  </aside>
</template>

<style scoped>
.side { width: 239px; flex: none; display: flex; flex-direction: column; border-right: 1px solid var(--line); }
.head { display: flex; align-items: center; justify-content: space-between; height: 22px; margin: 11px 15px 0; }
.head h1 { font-size: 17px; letter-spacing: -.018em; }
.compose { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 6px; color: var(--on-dark); background: var(--dark-grad); box-shadow: var(--shadow-1); }
.compose:hover { background: var(--dark-hover); }
.filters { display: flex; gap: 5px; margin: 10px 14.5px 0; }
.scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; padding: 8.5px 9px 20px; }
.item { display: flex; align-items: center; gap: 6px; width: 100%; height: 28px; padding: 0 6px; border-radius: 8px; }
.item:hover, .item.router-link-active:not(.current) { background: var(--surface-4); }
.item.current { background: transparent; } .item.current:hover { background: var(--surface-4); }
.badge { min-width: 16px; height: 16px; padding: 0 3px; border-radius: 8px; background: var(--pink); color: var(--on-dark); font: 500 10.5px/16px 'Inter Variable', sans-serif; text-align: center; }
.count { font-size: 11px; color: var(--pink); font-weight: 600; }
.magic { background: var(--ai-text); -webkit-background-clip: text; background-clip: text; color: transparent; }
.title { display: flex; align-items: center; justify-content: space-between; height: 24px; margin: 16px 4.5px 0 6px; color: var(--title); font-size: 13px; letter-spacing: -.028em; }
.title button { color: var(--ink-2); }
.new { color: var(--soft); }
.find { height: 28px; margin: 2px 6px; width: calc(100% - 12px); font-size: 13px; }
.none { padding: 4px 6px; }
@media (max-width: 860px) {
  .side { position: absolute; inset: 0 auto 0 0; z-index: 20; background: var(--surface-2); transform: translateX(-102%); visibility: hidden; transition: transform .2s, visibility .2s; }
  .side.open { transform: none; visibility: visible; box-shadow: var(--shadow); }
}
</style>
