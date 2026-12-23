<script setup lang="ts">
import type { Message } from '~/types'
const props = defineProps<{ message: Message }>()
const { ui, user, reply } = useStore()
const list = ref<HTMLElement>()
const bottom = () => nextTick(() => list.value?.scrollTo({ top: list.value.scrollHeight }))
watch(() => props.message.replies?.length, bottom)
</script>

<template>
  <aside class="thread" aria-label="Hilo">
    <header class="row"><b class="grow">Hilo</b><button class="icon-btn" aria-label="Cerrar hilo" @click="ui.threadId = null"><AppIcon name="close" :size="12" /></button></header>
    <div ref="list" class="list">
      <div v-for="r in [message, ...(message.replies ?? [])]" :key="r.id" class="item" :class="{ first: r === message }">
        <UserAvatar :avatar="user(r.userId).avatar" :size="26" /><div class="grow"><p><b>{{ user(r.userId).name }}</b> <span class="muted">{{ r.time }}</span></p><RichText :text="r.text" /></div>
      </div>
    </div>
    <ChatComposer simple placeholder="Responder…" class="box" @send="t => reply(message, t)" />
  </aside>
</template>

<style scoped>
.thread { width: 320px; flex: none; display: flex; flex-direction: column; border-left: 1px solid var(--line); background: var(--surface-2); }
header { height: 44px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--line); } b { font-weight: 520; }
.list { flex: 1; overflow: auto; padding: 16px; display: grid; gap: 14px; align-content: start; } .item { display: flex; gap: 9px; } .first { padding-bottom: 14px; border-bottom: 1px solid var(--line); } .box { margin: 0 12px 12px; }
@media (max-width: 1100px) { .thread { position: absolute; inset: 0 0 0 auto; z-index: 15; width: min(340px, 100%); box-shadow: var(--shadow); } }
</style>
