import * as mock from '~/data/mock'
import type { AiMessage, ChannelIcon, Conversation, DocItem, FileItem, Message, Reply, User } from '~/types'

const KEY = 'chat-clon:v2-es'
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

function seed() {
  return clone({
    conversations: mock.conversations,
    messages: mock.messages,
    tasks: mock.tasks,
    docs: mock.docs,
    favoriteDocs: ['doc-2'],
    notifications: mock.notifications,
    events: mock.events,
    integrations: mock.integrations,
    ai: [{ id: 'ai0', from: 'ai', text: '¡Hola! Pídeme un resumen, las tareas pendientes o las próximas reuniones. (Demo: las respuestas salen de los datos de ejemplo.)' }] as AiMessage[],
  })
}

function load() {
  const base = seed()
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...base, ...JSON.parse(raw) as typeof base } : base
  }
  catch {
    return base
  }
}

const state = reactive(load())
watch(state, () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)) }
  catch { /* sin espacio o almacenamiento bloqueado: se sigue solo en memoria */ }
}, { deep: true })

const ui = reactive({
  search: false,
  newMessage: false,
  newChannel: false,
  profileId: null as string | null,
  threadId: null as string | null,
  callId: null as string | null,
  catchUp: false,
  sidebar: false,
  toast: '',
  typing: {} as Record<string, boolean>,
})

let toastTimer: ReturnType<typeof setTimeout> | undefined
const unknown: User = { id: '?', name: 'Sin nombre', avatar: 'me', role: '', email: '', online: false }
const autoReplies = ['¡Suena bien!', 'Gracias, lo reviso.', 'Perfecto 👌', 'Entendido. Te respondo pronto.', 'Buena idea, hagámoslo.']

export function useStore() {
  const uid = () => crypto.randomUUID()
  const now = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  const user = (id: string) => mock.users.find(u => u.id === id) ?? unknown
  const conversation = (id: string) => state.conversations.find(c => c.id === id)
  const messagesOf = (id: string): Message[] => state.messages[id] ?? []

  function toast(text: string) {
    ui.toast = text
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { ui.toast = '' }, 2400)
  }

  function push(conversationId: string, message: Omit<Message, 'id' | 'time'>) {
    const list = state.messages[conversationId] ??= []
    list.push({ ...message, id: uid(), time: now() })
  }

  function send(conversationId: string, raw: string, files: FileItem[] = []) {
    const fence = raw.match(/```(?:\w+\n)?([\s\S]*?)```/)
    const text = (fence ? raw.replace(fence[0], '') : raw).trim()
    const code = fence?.[1]?.trim()
    if (!text && !code && !files.length) return
    push(conversationId, { type: 'text', userId: 'me', text, code: code || undefined, files: files.length ? files : undefined })

    const conv = conversation(conversationId)
    if (conv?.kind !== 'dm' || !conv.userId) return
    const from = conv.userId
    ui.typing[conversationId] = true
    setTimeout(() => {
      ui.typing[conversationId] = false
      push(conversationId, { type: 'text', userId: from, text: autoReplies[Math.floor(Math.random() * autoReplies.length)] ?? '¡Va!' })
    }, 1800)
  }

  function reply(message: Message, text: string) {
    if (!text.trim()) return
    const item: Reply = { id: uid(), userId: 'me', time: now(), text: text.trim() }
    ;(message.replies ??= []).push(item)
  }

  function react(message: Message, emoji: string) {
    const list = message.reactions ??= []
    const found = list.find(r => r.emoji === emoji)
    if (!found) list.push({ emoji, userIds: ['me'] })
    else if (!found.userIds.includes('me')) found.userIds.push('me')
    else {
      found.userIds = found.userIds.filter(id => id !== 'me')
      if (!found.userIds.length) message.reactions = list.filter(r => r !== found)
    }
  }

  function removeMessage(conversationId: string, id: string) {
    state.messages[conversationId] = messagesOf(conversationId).filter(m => m.id !== id)
    if (ui.threadId === id) ui.threadId = null
  }

  function createChannel(name: string, icon: ChannelIcon, memberIds: string[]): Conversation {
    const base = name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'canal'
    const id = conversation(base) ? `${base}-${uid().slice(0, 4)}` : base
    const conv: Conversation = { id, name: name.trim(), kind: 'channel', icon, memberIds: ['me', ...memberIds], favorite: false, unread: 0 }
    state.conversations.push(conv)
    state.messages[id] = []
    return conv
  }

  function openDm(userId: string): string {
    const found = state.conversations.find(c => c.kind === 'dm' && c.userId === userId)
    if (found) return found.id
    state.conversations.push({ id: userId, name: user(userId).name, kind: 'dm', userId, memberIds: ['me', userId], favorite: false, unread: 0 })
    state.messages[userId] ??= []
    return userId
  }

  function startCall(conversationId: string) {
    if (ui.callId) return
    ui.callId = conversationId
    push(conversationId, { type: 'call', userId: 'me', text: 'en la llamada', participants: ['me'] })
  }

  function createDoc(kind: DocItem['kind'], conversationId?: string): DocItem {
    const doc: DocItem = { id: uid(), kind, title: 'Sin título', body: '', updated: 'Ahora', authorId: 'me', conversationId }
    state.docs.unshift(doc)
    return doc
  }

  function summary(conversationId: string): string[] {
    return messagesOf(conversationId).filter(m => m.type !== 'divider').slice(-5).map((m) => {
      if (m.type === 'call') return `${(m.participants ?? []).map(id => user(id).name).join(', ')} en una llamada.`
      const extra = [
        m.meeting && `reunión “${m.meeting.title}”`,
        m.files?.length && `${m.files.length} archivo${m.files.length > 1 ? 's' : ''}`,
        m.code && 'código',
        m.replies?.length && `${m.replies.length} respuestas`,
      ].filter(Boolean).join(', ')
      return `${user(m.userId).name}: ${m.text || 'compartió contenido'}${extra ? ` (${extra})` : ''}`
    })
  }

  function askAi(question: string) {
    const q = question.trim()
    if (!q) return
    state.ai.push({ id: uid(), from: 'me', text: q })
    let text = 'Esto es una demo sin un modelo de IA real. Prueba con “resumen de Marketing”, “tareas pendientes” o “próximas reuniones”.'
    if (/tarea|proyecto|pendiente/i.test(q)) {
      text = state.tasks.filter(t => t.status !== 'done').map(t => `• ${t.title} — ${user(t.assigneeId).name}, para el ${t.due}`).join('\n') || 'No hay tareas pendientes.'
    }
    else if (/reuni|calendario|evento|agenda/i.test(q)) {
      text = state.events.filter(e => e.date >= mock.isoDay()).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).map(e => `• ${e.date} ${e.start} — ${e.title}`).join('\n') || 'No hay próximas reuniones.'
    }
    else if (/resum|al d[ií]a/i.test(q)) {
      const conv = state.conversations.find(c => q.toLowerCase().includes(c.name.toLowerCase())) ?? conversation('marketing')
      if (conv) text = `Lo último en ${conv.name}:\n${summary(conv.id).map(l => `• ${l}`).join('\n') || 'Todavía no hay mensajes.'}`
    }
    setTimeout(() => state.ai.push({ id: uid(), from: 'ai', text }), 600)
  }

  function reset() {
    Object.assign(state, seed())
    toast('Datos de ejemplo restaurados')
  }

  const unreadNotifications = computed(() => state.notifications.filter(n => !n.read && !n.archived).length)

  return {
    state, ui, users: mock.users, uid, now, user, conversation, messagesOf, toast, send, reply, react, removeMessage,
    createChannel, openDm, startCall, createDoc, summary, askAi, reset, unreadNotifications,
  }
}
