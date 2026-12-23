<script setup lang="ts">
const props = defineProps<{ text: string }>()
const { users, ui } = useStore()
interface Part { kind: 'text' | 'bold' | 'code' | 'link' | 'mention', value: string, id?: string }
const parts = computed<Part[]>(() => {
  const names = users.map(u => u.name).sort((a, b) => b.length - a.length).join('|')
  const re = new RegExp(`(\\*\\*[^*]+\\*\\*|\`[^\`]+\`|https?://[^\\s]+|@(?:${names}))`, 'g')
  return props.text.split(re).filter(Boolean).map((s): Part => {
    if (/^\*\*[^*]+\*\*$/.test(s)) return { kind: 'bold', value: s.slice(2, -2) }
    if (/^`[^`]+`$/.test(s)) return { kind: 'code', value: s.slice(1, -1) }
    if (/^https?:\/\//.test(s)) return { kind: 'link', value: s }
    const u = s.startsWith('@') ? users.find(x => `@${x.name}` === s) : undefined
    return u ? { kind: 'mention', value: s, id: u.id } : { kind: 'text', value: s }
  })
})
</script>

<template>
  <p class="rich pre"><template v-for="(p, i) in parts" :key="i"><b v-if="p.kind === 'bold'">{{ p.value }}</b><code v-else-if="p.kind === 'code'">{{ p.value }}</code><a v-else-if="p.kind === 'link'" :href="p.value" target="_blank" rel="noopener noreferrer">{{ p.value }}</a><button v-else-if="p.kind === 'mention'" class="at" @click="ui.profileId = p.id ?? null">{{ p.value }}</button><template v-else>{{ p.value }}</template></template></p>
</template>

<style scoped>
.rich { max-width: 740px; color: var(--text); line-height: 22.4px; font-weight: 420; letter-spacing: .012em; }
b { font-weight: 600; } a { color: var(--violet); text-decoration: underline; }
code { padding: 1px 5px; border-radius: 5px; background: var(--hover); font: 12.5px 'JetBrains Mono Variable', monospace; }
.at { padding: 0 3px; border-radius: 4px; background: var(--violet-bg); color: var(--violet); }
</style>
