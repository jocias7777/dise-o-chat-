<script setup lang="ts">
const { state } = useStore()
</script>

<template>
  <PageHeader icon="mention" title="Menciones" />
  <div class="page-body"><NotificationList :items="state.notifications.filter(n => n.kind === 'mention' && !n.archived)" /></div>
</template>
