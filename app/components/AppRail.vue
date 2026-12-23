<script setup lang="ts">
import type { IconName } from '~/data/icons'
const { ui } = useStore()
const route = useRoute()
const items: { icon: IconName, label: string, to: string, match: string }[] = [
  { icon: 'chat', label: 'Chat', to: '/chat/marketing', match: '/chat' },
  { icon: 'grid', label: 'Aplicaciones', to: '/apps', match: '/apps' },
  { icon: 'inbox', label: 'Bandeja de entrada', to: '/inbox', match: '/inbox' },
  { icon: 'note', label: 'Notas', to: '/notes', match: '/notes' },
  { icon: 'doc', label: 'Documentos', to: '/docs', match: '/docs' },
  { icon: 'people', label: 'Personas', to: '/people', match: '/people' },
]
</script>

<template>
  <nav class="rail" aria-label="Principal">
    <NuxtLink to="/chat/marketing" class="logo" aria-label="Inicio"><img src="/favicon.svg" width="22.500" height="27.500" alt=""></NuxtLink>
    <button class="item" title="Buscar (Ctrl+K)" aria-label="Buscar" @click="ui.search = true"><AppIcon name="search" /></button>
    <NuxtLink v-for="i in items" :key="i.to" :to="i.to" class="item" :class="{ on: route.path.startsWith(i.match) }" :title="i.label" :aria-label="i.label"><AppIcon :name="i.icon" /></NuxtLink>
    <button class="item me" title="Tu perfil" aria-label="Tu perfil" @click="ui.profileId = 'me'"><UserAvatar avatar="me" :size="22" online /></button>
  </nav>
</template>

<style scoped>
.rail { width: 43px; flex: none; display: flex; flex-direction: column; align-items: center; padding: 12.5px 0 12px; }
.logo { height: 27.5px; margin-bottom: 9.5px; } .logo img { display: block; }
.item { display: grid; place-items: center; width: 28px; height: 28px; flex: none; border-radius: 9px; color: var(--ink-2); }
.item:hover { background: var(--hover); } .item.on { background: var(--active); }
.me { margin-top: auto; }
</style>
