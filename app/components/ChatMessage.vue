<script setup lang="ts">
import type { Message } from '~/types'
const props = defineProps<{ message: Message, conversationId: string }>()
const { state, ui, user, react, removeMessage, toast } = useStore()
const author = computed(() => user(props.message.userId))
const participants = computed(() => (props.message.participants ?? []).map(user))
const editing = ref(false)
const draft = ref('')
const picker = ref(false)
const asking = ref(false)
const emojis = ['👍', '❤️', '🎉', '😂', '👀']

function openThread() {
  const m = props.message
  m.unreadReplies = 0
  ui.threadId = m.id
}
function edit() { draft.value = props.message.text; editing.value = true }
function saveEdit() {
  const m = props.message
  if (draft.value.trim()) { m.text = draft.value.trim(); m.edited = true }
  editing.value = false
}
function choose(e: string) { react(props.message, e); picker.value = false }
async function copy() {
  try { await navigator.clipboard.writeText(props.message.text); toast('Mensaje copiado') }
  catch { toast('No se pudo copiar') }
}
function openMeeting() {
  const found = state.events.find(e => e.title === props.message.meeting?.title)
  navigateTo(found ? `/calendar?date=${found.date}` : '/calendar')
}
</script>

<template>
  <div v-if="message.type === 'divider'" class="divider">
    <span class="pill">{{ message.text }}</span>
    <button class="ask" @click="ui.catchUp = true"><AiMark white />Ponte al día con IA</button><i />
  </div>

  <article v-else :id="message.id" class="msg" :class="{ threaded: message.replies?.length }">
    <span v-if="message.type === 'call'" class="phone">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.200 4.500 6 2.900c.9-.8 2.200-.7 2.900.3l2 2.900c.6.8.5 1.900-.2 2.600L9.400 10c.9 2 2.600 3.700 4.600 4.600l1.300-1.300c.7-.7 1.800-.8 2.600-.2l2.900 2c1 .7 1.100 2 .3 2.900l-1.600 1.800c-1 1.100-2.500 1.600-3.900 1.200C9.400 19 5 14.600 3 8.400c-.4-1.400 0-2.900 1.200-3.900z" fill="#a9adb5" /><path d="M14.500 6.500a4.500 4.500 0 0 1 3.200 3.200M15 2.500a8.700 8.700 0 0 1 6.600 6.600" fill="none" stroke="#85898f" stroke-width="1.700" stroke-linecap="round" /></svg>
    </span>
    <button v-else class="face" :aria-label="`Perfil de ${author.name}`" @click="ui.profileId = author.id"><UserAvatar :avatar="author.avatar" :online="author.online" /></button>

    <div class="body">
      <header class="by"><span class="name">{{ message.type === 'call' ? 'Llamada iniciada' : author.name }}</span><span v-if="message.type !== 'call' && author.status" class="status">{{ author.status }}</span><i class="dot" /><time>{{ message.time }}</time><span v-if="message.edited" class="muted">(editado)</span></header>

      <div v-if="message.type === 'call'" class="joined">
        <AvatarGroup :avatars="message.participantAvatars ?? participants.map(p => p.avatar)" />
        <p><span>{{ participants.map(p => p.id === 'me' ? 'Tú' : p.name).join(', ') }}</span> {{ message.text }}</p>
      </div>

      <form v-if="editing" class="edit" @submit.prevent="saveEdit"><input v-model="draft" class="field" aria-label="Editar mensaje" autofocus @keydown.esc="editing = false"><button class="btn dark">Guardar</button><button type="button" class="btn" @click="editing = false">Cancelar</button></form>
      <RichText v-else-if="message.type === 'text' && message.text" :text="message.text" class="words" />

      <button v-if="message.meeting" class="card attach meeting" @click="openMeeting">
        <svg class="glyph" width="18" height="15" viewBox="0 0 28 22" aria-hidden="true"><path d="M0 6h6v10H0z" fill="#3b7ded" /><path d="M0 16h6v6H2a2 2 0 0 1-2-2z" fill="#2160c9" /><path d="M6 0v6H0z" fill="#e8453c" /><path d="M6 0h13a2 2 0 0 1 2 2v7l-5 2V6H6z" fill="#fbbc13" /><path d="M6 16h10v-5l5 2v7a2 2 0 0 1-2 2H6z" fill="#2ea650" /><path d="m16 11 10-8.300c.7-.6 1.500-.2 1.500.7v15.200c0 .9-.8 1.300-1.500.7z" fill="#25964a" /><path d="M6 6h10v10H6z" fill="#fff" /></svg>
        <span><b>{{ message.meeting.title }}</b><small>{{ message.meeting.date }}<i class="dot pale" />{{ message.meeting.time }}</small></span>
      </button>

      <div v-if="message.files?.length" class="files">
        <button v-for="f in message.files" :key="f.id" class="card attach" @click="toast(`${f.name} es un archivo de ejemplo`)">
          <svg class="glyph" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 0h6v6.500A4.500 4.500 0 0 0 16.500 11H24v7a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#1fc4fb" /><path d="M13.600 0c.6.100 1.100.400 1.500.800l7.900 7.200c.400.400.700.900.900 1.500h-7.300a3 3 0 0 1-3-3z" fill="#1fc4fb" /><path d="M5 15h9.500M5 19h6.500" stroke="#fff" stroke-width="1.700" stroke-linecap="round" /></svg>
          <span><b>{{ f.name }}</b><small>{{ f.meta }}<i class="dot pale" /><em><svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="#1fc15f" /><path d="m3.700 6.200 1.600 1.500 3-3.200" fill="none" stroke="#fff" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round" /></svg>Subido</em></small></span>
        </button>
      </div>

      <CodeBlock v-if="message.code" :code="message.code" class="snippet" />

      <div v-if="message.reactions?.length" class="reactions"><button v-for="r in message.reactions" :key="r.emoji" class="pill" :class="{ mine: r.userIds.includes('me') }" :title="r.userIds.map(id => user(id).name).join(', ')" @click="react(message, r.emoji)">{{ r.emoji }} {{ r.userIds.length }}</button></div>

      <button v-if="message.replies?.length" class="replies" @click="openThread"><AvatarGroup :avatars="['sarah', 'michael', 'ramie']" /><b>{{ message.replies.length }} {{ message.replies.length === 1 ? 'respuesta' : 'respuestas' }}</b><span v-if="message.unreadReplies">{{ message.unreadReplies }} sin leer</span></button>
    </div>

    <div v-if="message.type === 'text'" class="tools" @mouseleave="picker = false">
      <template v-if="picker"><button v-for="e in emojis" :key="e" class="icon-btn" :aria-label="`Reaccionar ${e}`" @click="choose(e)">{{ e }}</button></template>
      <template v-else>
        <button class="icon-btn" title="Reaccionar" aria-label="Reaccionar" @click="picker = true"><AppIcon name="smile" /></button>
        <button class="icon-btn" title="Responder en hilo" aria-label="Responder en hilo" @click="openThread"><AppIcon name="reply" /></button>
        <button class="icon-btn" title="Copiar" aria-label="Copiar" @click="copy"><AppIcon name="copy" /></button>
        <template v-if="message.userId === 'me'"><button class="icon-btn" title="Editar" aria-label="Editar" @click="edit"><AppIcon name="edit" /></button><button class="icon-btn" title="Eliminar" aria-label="Eliminar" @click="asking = true"><AppIcon name="trash" /></button></template>
      </template>
    </div>
    <UiConfirm v-if="asking" title="Eliminar mensaje" text="Este mensaje se eliminará." action="Eliminar" danger @close="asking = false" @confirm="removeMessage(conversationId, message.id)" />
  </article>
</template>

<style scoped>
.msg { position: relative; display: flex; gap: 12px; }
.face { align-self: flex-start; border-radius: 50%; }
.phone { display: grid; place-items: center; width: 32px; height: 32px; flex: none; border-radius: 50%; background: var(--surface-4); }
.body { flex: 1; min-width: 0; }
.by { display: flex; align-items: center; height: 20px; margin-top: -2.5px; white-space: nowrap; }
.name { font-weight: 480; letter-spacing: .008em; } .status { margin-left: 4px; }
.dot { width: 3px; height: 3px; margin: 0 7px; border-radius: 50%; background: var(--soft); flex: none; } .dot.pale { background: var(--line-3); margin: 0 8px; }
time { font-size: 13px; letter-spacing: -.028em; color: var(--text); font-weight: 420; } .by .muted { margin-left: 6px; font-size: 12px; }
.words { margin-top: 3px; }
.joined { display: flex; align-items: center; gap: 8px; margin-top: 4.5px; color: var(--soft); min-height: 20px; letter-spacing: .008em; } .joined span { color: var(--ink); }
.attach { display: flex; align-items: center; width: 300px; max-width: 100%; height: 55px; padding: 0 14px 0 52px; position: relative; }
.attach:hover { background: var(--surface-3); }
.meeting { margin-top: 10px; } .glyph { position: absolute; left: 15.500px; } .meeting .glyph { left: 17px; }
.attach > span { display: grid; gap: 0; min-width: 0; } .attach b { font-weight: 480; letter-spacing: .012em; color: var(--text-strong); line-height: 20px; }
small { display: flex; align-items: center; font-size: 13px; letter-spacing: -.028em; line-height: 20px; color: var(--faint); white-space: nowrap; } em { display: flex; align-items: center; gap: 7px; font-style: normal; color: var(--green); font-weight: 480; }
.files { display: flex; flex-wrap: wrap; gap: 11px; margin-top: 9.500px; } .files .attach { width: 260px; }
.snippet { margin-top: 9.500px; }
.replies { display: flex; align-items: center; gap: 6px; margin-top: 17px; height: 20px; color: var(--faint); letter-spacing: .008em; } .replies b { font-weight: 520; color: var(--text-strong); } .replies:hover b { text-decoration: underline; }
.threaded::before { content: ''; position: absolute; left: 16px; top: 41px; bottom: 9.500px; width: 19px; border: solid var(--line-2); border-width: 0 0 1.250px 1.250px; border-bottom-left-radius: 10px; }
.divider { display: flex; align-items: center; margin-bottom: 2.500px; } .threaded { margin-bottom: -1.500px; } .divider .pill { border-radius: 8px; } .divider i { flex: 1; height: 1px; margin-left: 12px; background: var(--line); }
.ask { display: flex; align-items: center; gap: 5px; height: 22.500px; margin-left: 7.500px; padding: 0 6px; border-radius: 8px; background: var(--ai); color: var(--on-dark); font-size: 13px; letter-spacing: -.028em; box-shadow: inset 0 0 0 1px var(--ai-line), var(--shadow-1); white-space: nowrap; } .ask:hover { filter: brightness(1.04) saturate(1.1); }
.reactions { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px; } .mine { border-color: var(--focus); background: var(--violet-bg); }
.tools { position: absolute; right: 0; top: -14px; display: flex; padding: 2px; border: 1px solid var(--line-2); border-radius: 10px; background: var(--surface); box-shadow: var(--shadow-2); opacity: 0; pointer-events: none; }
.msg:hover .tools, .tools:focus-within { opacity: 1; pointer-events: auto; }
.edit { display: flex; gap: 6px; margin-top: 4px; max-width: 740px; }
</style>
