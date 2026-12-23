<script setup lang="ts">
const model = defineModel<string[]>({ required: true })
const props = defineProps<{ single?: boolean }>()
const { users } = useStore()
const q = ref('')
const list = computed(() => users.filter(u => u.id !== 'me' && u.name.toLowerCase().includes(q.value.trim().toLowerCase())))
function toggle(id: string) {
  if (model.value.includes(id)) model.value = model.value.filter(x => x !== id)
  else model.value = props.single ? [id] : [...model.value, id]
}
</script>

<template>
  <div class="stack">
    <input v-model="q" class="field" placeholder="Buscar personas" aria-label="Buscar personas">
    <ul class="list">
      <li v-for="u in list" :key="u.id"><button type="button" class="person" :aria-pressed="model.includes(u.id)" @click="toggle(u.id)"><UserAvatar :avatar="u.avatar" :size="24" :online="u.online" /><span class="grow truncate">{{ u.name }} <span class="muted">{{ u.role }}</span></span><AppIcon v-if="model.includes(u.id)" name="check" /></button></li>
      <li v-if="!list.length" class="muted">No se encontró a nadie</li>
    </ul>
  </div>
</template>

<style scoped>
.list { max-height: 200px; overflow: auto; margin: 0 -6px; }
.person { display: flex; align-items: center; gap: 9px; width: 100%; height: 36px; padding: 0 8px; border-radius: 8px; }
.person:hover, .person[aria-pressed=true] { background: var(--hover); }
</style>
