<script setup lang="ts">
const { state } = useStore()
const unread = ref(false)
const items = computed(() => state.notifications.filter(n => !n.archived && (!unread.value || !n.read)))
</script>

<template>
  <PageHeader icon="notification" title="Notificaciones"><button class="pill" :class="{ on: unread }" :aria-pressed="unread" @click="unread = !unread">No leídas</button><button class="btn" @click="state.notifications.forEach(n => { n.read = true })">Marcar todas como leídas</button></PageHeader>
  <div class="page-body"><NotificationList :items="items" archive /></div>
</template>
