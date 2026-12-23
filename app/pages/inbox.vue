<script setup lang="ts">
const { state } = useStore()
const archived = ref(false)
</script>

<template>
  <PageHeader icon="inbox" title="Bandeja de entrada"><button class="pill" :class="{ on: !archived }" @click="archived = false">Activas</button><button class="pill" :class="{ on: archived }" @click="archived = true">Archivadas</button></PageHeader>
  <div class="page-body"><NotificationList :items="state.notifications.filter(n => n.archived === archived)" archive /></div>
</template>
