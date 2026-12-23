<script setup lang="ts">
const { state, toast } = useStore()
</script>

<template>
  <PageHeader icon="grid" title="Aplicaciones" />
  <div class="page-body"><div class="tiles"><div v-for="a in state.integrations" :key="a.id" class="card tile"><span class="mark" :style="{ background: a.color }">{{ a.name[0] }}</span><span>{{ a.name }}</span><span class="muted">{{ a.description }}</span><button class="btn" :class="{ dark: !a.connected }" @click="a.connected = !a.connected; toast(`${a.name}${a.connected ? ': conexión activada' : ': conexión desactivada'} (demo)`)">{{ a.connected ? 'Desconectar' : 'Conectar' }}</button></div></div></div>
</template>

<style scoped>.mark { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; color: var(--on-dark); font-weight: 600; }</style>
