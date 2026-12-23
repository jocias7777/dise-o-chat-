<script setup lang="ts">
const { ui, users } = useStore()
const q = ref('')
const list = computed(() => users.filter(u => `${u.name} ${u.role}`.toLowerCase().includes(q.value.trim().toLowerCase())))
</script>

<template>
  <PageHeader icon="people" title="Personas"><input v-model="q" class="field find" placeholder="Buscar personas" aria-label="Buscar personas"></PageHeader>
  <div class="page-body"><div class="tiles"><button v-for="u in list" :key="u.id" class="card tile" @click="ui.profileId = u.id"><UserAvatar :avatar="u.avatar" :size="48" :online="u.online" /><span>{{ u.name }}</span><span class="muted">{{ u.role }}</span></button></div><p v-if="!list.length" class="empty">No se encontró a nadie</p></div>
</template>

<style scoped>.find { width: 180px; }</style>
