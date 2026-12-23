<script setup lang="ts">
import type { FileItem } from '~/types'
const props = defineProps<{ placeholder: string, simple?: boolean }>()
const emit = defineEmits<{ send: [text: string, files: FileItem[]] }>()
const { users, uid } = useStore()
const text = ref('')
const files = ref<FileItem[]>([])
const area = ref<HTMLTextAreaElement>()
const upload = ref<HTMLInputElement>()
const menu = ref<'emoji' | 'mention' | null>(null)
const emojis = ['😀', '😂', '😍', '🤔', '👍', '👏', '🙏', '🎉', '🔥', '❤️', '🚀', '✅']
const people = users.filter(u => u.id !== 'me')
const ready = computed(() => Boolean(text.value.trim() || files.value.length))

function resize() { const a = area.value; if (a) { a.style.height = 'auto'; a.style.height = `${Math.min(a.scrollHeight, 160)}px` } }
watch(text, () => nextTick(resize))
function insert(value: string) {
  const a = area.value
  const at = a?.selectionStart ?? text.value.length
  text.value = text.value.slice(0, at) + value + text.value.slice(a?.selectionEnd ?? at)
  menu.value = null
  nextTick(() => { a?.focus(); a?.setSelectionRange(at + value.length, at + value.length) })
}
function submit() {
  if (!ready.value) return
  emit('send', text.value, files.value)
  text.value = ''
  files.value = []
  menu.value = null
}
function onEnter(e: KeyboardEvent) { if (!e.shiftKey && !e.isComposing) { e.preventDefault(); submit() } }
function pick(e: Event) {
  const input = e.target as HTMLInputElement
  for (const f of input.files ?? []) {
    const size = f.size > 1e6 ? `${(f.size / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(f.size / 1e3))} KB`
    files.value.push({ id: uid(), name: f.name, meta: `${size} ${(f.name.split('.').pop() ?? '').toUpperCase()}` })
  }
  input.value = ''
}
</script>

<template>
  <form class="composer card" @submit.prevent="submit">
    <div v-if="files.length" class="chips"><span v-for="f in files" :key="f.id" class="pill">{{ f.name }}<button type="button" :aria-label="`Quitar ${f.name}`" @click="files = files.filter(x => x.id !== f.id)"><AppIcon name="close" :size="9" /></button></span></div>
    <textarea ref="area" v-model="text" rows="1" :placeholder="props.placeholder" :aria-label="props.placeholder" @keydown.enter="onEnter" />
    <div class="bar">
      <template v-if="!simple">
        <button type="button" class="icon-btn" title="Adjuntar archivos" aria-label="Adjuntar archivos" @click="upload?.click()"><AppIcon name="clip" /></button>
        <input ref="upload" type="file" multiple hidden @change="pick">
        <button type="button" class="icon-btn" title="Bloque de código" aria-label="Bloque de código" @click="insert('```\n\n```')"><AppIcon name="code" /></button>
      </template>
      <button type="button" class="icon-btn" title="Mencionar" aria-label="Mencionar" @click="menu = menu === 'mention' ? null : 'mention'"><AppIcon name="at" /></button>
      <button type="button" class="icon-btn" title="Emoji" aria-label="Emoji" @click="menu = menu === 'emoji' ? null : 'emoji'"><AppIcon name="smile" /></button>
      <span class="grow" />
      <button class="btn dark" :disabled="!ready"><AppIcon name="send" :size="12" />Enviar</button>
    </div>
    <div v-if="menu === 'emoji'" class="menu emoji"><button v-for="e in emojis" :key="e" type="button" class="icon-btn" @click="insert(e)">{{ e }}</button></div>
    <div v-if="menu === 'mention'" class="menu"><button v-for="p in people" :key="p.id" type="button" class="person" @click="insert(`@${p.name} `)"><UserAvatar :avatar="p.avatar" :size="18" />{{ p.name }}</button></div>
  </form>
</template>

<style scoped>
.composer { position: relative; padding: 9px 8px 7px; background: var(--surface); } .composer:focus-within { border-color: var(--focus-soft); }
textarea { display: block; width: 100%; padding: 0 6px; border: 0; outline: 0; resize: none; background: none; line-height: 21px; } textarea::placeholder { color: var(--faint); }
.bar { display: flex; align-items: center; margin-top: 6px; } .chips { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 4px 8px; }
.menu { position: absolute; left: 8px; bottom: calc(100% + 6px); z-index: 10; max-height: 220px; overflow: auto; padding: 5px; border: 1px solid var(--line-2); border-radius: 12px; background: var(--surface); box-shadow: var(--shadow); } .emoji { display: grid; grid-template-columns: repeat(6, 28px); }
.person { display: flex; align-items: center; gap: 8px; width: 180px; height: 30px; padding: 0 7px; border-radius: 8px; } .person:hover { background: var(--hover); }
</style>
