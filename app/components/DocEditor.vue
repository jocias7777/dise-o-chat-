<script setup lang="ts">
const props = defineProps<{ id: string, kind: 'doc' | 'note' }>()
const { state, toast } = useStore()
const asking = ref(false)
const doc = computed(() => state.docs.find(d => d.id === props.id && d.kind === props.kind))
const fav = computed(() => state.favoriteDocs.includes(props.id))
function toggle() { state.favoriteDocs = fav.value ? state.favoriteDocs.filter(x => x !== props.id) : [...state.favoriteDocs, props.id] }
async function remove() {
  // Se guarda antes de navegar: al cambiar de ruta, props.id deja de ser este documento.
  const { id, kind } = props
  await navigateTo(`/${kind}s`)
  state.docs = state.docs.filter(d => d.id !== id)
  state.favoriteDocs = state.favoriteDocs.filter(x => x !== id)
  toast('Eliminado')
}
</script>

<template>
  <PageHeader :icon="kind" :title="doc?.title || 'Sin título'">
    <NuxtLink :to="`/${kind}s`" class="btn">{{ kind === 'doc' ? 'Todos los documentos' : 'Todas las notas' }}</NuxtLink>
    <template v-if="doc"><button class="icon-btn" :class="{ on: fav }" aria-label="Favorito" :aria-pressed="fav" @click="toggle"><AppIcon name="star" /></button><button class="icon-btn" aria-label="Eliminar" @click="asking = true"><AppIcon name="trash" /></button></template>
  </PageHeader>
  <div v-if="doc" class="page-body"><div class="sheet"><input v-model="doc.title" aria-label="Título" placeholder="Sin título" @input="doc.updated = 'Ahora'"><p class="muted">Se guarda solo · {{ doc.updated }}</p><textarea v-model="doc.body" aria-label="Contenido" placeholder="Empieza a escribir…" @input="doc.updated = 'Ahora'" /></div></div>
  <UiConfirm v-if="doc && asking" :title="kind === 'doc' ? 'Eliminar documento' : 'Eliminar nota'" :text="`“${doc.title || 'Sin título'}” se eliminará.`" action="Eliminar" danger @close="asking = false" @confirm="remove" />
  <p v-if="!doc" class="empty">{{ kind === 'doc' ? 'Este documento' : 'Esta nota' }} no existe.</p>
</template>

<style scoped>
.sheet { max-width: 680px; height: 100%; margin: 0 auto; display: flex; flex-direction: column; gap: 8px; } input, textarea { width: 100%; border: 0; outline: 0; background: none; padding: 0; } input { font-size: 26px; line-height: 34px; font-weight: 550; letter-spacing: -.02em; } textarea { flex: 1; min-height: 300px; resize: none; margin-top: 12px; font-size: 15px; line-height: 25px; color: var(--text); }
</style>
