<script setup lang="ts">
import type { IconName } from '~/data/icons'
const { state, ui, users, user, openDm } = useStore()
const query = ref('')
const index = ref(0)
interface Hit { key: string, icon: IconName, title: string, sub: string, go: () => void }
const hits = computed<Hit[]>(() => {
  const q = query.value.trim().toLowerCase()
  const has = (s: string) => s.toLowerCase().includes(q)
  const out: Hit[] = state.conversations.filter(c => has(c.name)).map((c): Hit => ({ key: `c${c.id}`, icon: 'chat', title: c.name, sub: c.kind === 'dm' ? 'Mensaje directo' : 'Canal', go: () => navigateTo(`/chat/${c.id}`) }))
  if (!q) return out.slice(0, 7)
  out.push(...users.filter(u => u.id !== 'me' && has(u.name) && !state.conversations.some(c => c.userId === u.id)).map((u): Hit => ({ key: `u${u.id}`, icon: 'people', title: u.name, sub: u.role, go: () => navigateTo(`/chat/${openDm(u.id)}`) })))
  out.push(...state.docs.filter(d => has(d.title) || has(d.body)).map((d): Hit => ({ key: `d${d.id}`, icon: d.kind, title: d.title, sub: d.kind === 'doc' ? 'Documento' : 'Nota', go: () => navigateTo(`/${d.kind}s/${d.id}`) })))
  for (const c of state.conversations) {
    for (const m of state.messages[c.id] ?? []) {
      if (m.type === 'text' && has(m.text)) out.push({ key: m.id, icon: 'reply', title: m.text, sub: `${user(m.userId).name} en ${c.name}`, go: () => navigateTo(`/chat/${c.id}#${m.id}`) })
    }
  }
  return out.slice(0, 12)
})
watch(query, () => { index.value = 0 })
function pick(hit?: Hit) { if (hit) { ui.search = false; hit.go() } }
function move(step: number) { if (hits.value.length) index.value = (index.value + step + hits.value.length) % hits.value.length }
</script>

<template>
  <ModalBox title="Buscar" @close="ui.search = false">
    <input v-model="query" class="field" autofocus placeholder="Conversaciones, personas, documentos o mensajes" aria-label="Buscar" @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.enter="pick(hits[index])">
    <ul class="hits">
      <li v-for="(h, i) in hits" :key="h.key"><button class="hit" :class="{ on: i === index }" @mouseenter="index = i" @click="pick(h)"><AppIcon :name="h.icon" /><span class="grow truncate">{{ h.title }}</span><span class="muted truncate sub">{{ h.sub }}</span></button></li>
      <li v-if="!hits.length" class="empty">Sin resultados para “{{ query }}”</li>
    </ul>
  </ModalBox>
</template>

<style scoped>
.hits { max-height: 340px; overflow: auto; margin: 0 -6px; }
.hit { display: flex; align-items: center; gap: 9px; width: 100%; height: 34px; padding: 0 8px; border-radius: 8px; }
.hit.on { background: var(--hover); } .sub { max-width: 150px; }
</style>
