<script setup lang="ts">
const props = defineProps<{ code: string }>()
const { toast } = useStore()
const tokens = computed(() => {
  const re = /(\/\/[^\n]*(?=\n|$))|(["'`][^"'`\n]*["'`])|(<\/?[a-z][\w-]*>?)|\b(function|const|let|return|if|else|import|from|export|async|await|new|class)\b|([A-Za-z_$][\w$.]*=?)|([\s\S])/g
  const kinds = ['comment', 'str', 'tag', 'key', 'id', 'punct']
  return [...props.code.matchAll(re)].map(m => ({ text: m[0], kind: m[0] === '>' ? 'tag' : kinds[m.slice(1).findIndex(g => g !== undefined)] ?? 'punct' }))
})
async function copy() {
  try { await navigator.clipboard.writeText(props.code); toast('Código copiado') }
  catch { toast('No se pudo copiar') }
}
</script>

<template>
  <div class="code card">
    <button class="icon-btn copy" title="Copiar código" aria-label="Copiar código" @click="copy"><AppIcon name="copy" /></button>
    <pre><span v-for="(t, i) in tokens" :key="i" :class="t.kind">{{ t.text }}</span></pre>
  </div>
</template>

<style scoped>
.code { position: relative; max-width: 740px; background: var(--surface-3); }
pre { margin: 0; padding: 10px 11.500px; overflow-x: auto; font: 420 12.8px/20px 'JetBrains Mono Variable', monospace; letter-spacing: 0; font-variant-ligatures: none; tab-size: 2; }
.copy { position: absolute; right: 6px; top: 6px; background: var(--surface-3); opacity: 0; } .code:hover .copy, .copy:focus-visible { opacity: 1; }
.tag { color: var(--code-tag); } .id { color: var(--code-id); } .str { color: var(--code-str); } .key { color: var(--code-key); } .punct { color: var(--code-punct); } .comment { color: var(--code-comment); }
</style>
