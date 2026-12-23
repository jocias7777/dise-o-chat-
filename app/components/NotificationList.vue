<script setup lang="ts">
import type { NotificationItem } from '~/types'
defineProps<{ items: NotificationItem[], archive?: boolean }>()
const { user } = useStore()
function open(n: NotificationItem) { n.read = true; navigateTo(n.to) }
</script>

<template>
  <ul class="list">
    <li v-for="n in items" :key="n.id" class="row" :class="{ unread: !n.read }">
      <button class="open row grow" @click="open(n)"><UserAvatar :avatar="user(n.userId).avatar" /><span class="grow"><b>{{ user(n.userId).name }}</b> {{ n.text }} <b>{{ n.target }}</b><span class="muted time">{{ n.time }}</span></span><i v-if="!n.read" /></button>
      <button class="icon-btn" :title="n.read ? 'Marcar como no leída' : 'Marcar como leída'" :aria-label="n.read ? 'Marcar como no leída' : 'Marcar como leída'" @click="n.read = !n.read"><AppIcon name="check" /></button>
      <button v-if="archive" class="icon-btn" :title="n.archived ? 'Regresar a la bandeja' : 'Archivar'" :aria-label="n.archived ? 'Regresar a la bandeja' : 'Archivar'" @click="n.archived = !n.archived"><AppIcon name="inbox" /></button>
    </li>
    <li v-if="!items.length" class="empty">No tienes nada pendiente ✨</li>
  </ul>
</template>

<style scoped>
.list { max-width: 760px; } li.row { border-radius: 12px; padding-right: 8px; } li.row:hover { background: var(--surface-4); } .open { padding: 10px; gap: 12px; color: var(--text); } b { font-weight: 500; color: var(--ink); } .time { display: block; } i { width: 7px; height: 7px; border-radius: 50%; background: var(--pink); flex: none; }
</style>
