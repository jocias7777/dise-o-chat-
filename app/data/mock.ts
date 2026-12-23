import type {
  CalendarEvent, Conversation, DocItem, Integration, Message, NotificationItem, Reply, Task, User,
} from '~/types'

export const users: User[] = [
  { id: 'me', name: 'Alex Rivera', avatar: 'me', role: 'Gerente de producto', email: 'alex@example.com', online: true },
  { id: 'jack', name: 'Jack Doe', avatar: 'jack', role: 'Líder de equipo', email: 'jack@example.com', online: true, status: '🏡' },
  { id: 'david', name: 'David Bower', avatar: 'viking', role: 'Diseño de animación', email: 'david@example.com', online: false },
  { id: 'ramie', name: 'Ramie', avatar: 'ramie', role: 'Ingeniería frontend', email: 'ramie@example.com', online: false },
  { id: 'lucas', name: 'Lucas', avatar: 'michael', role: 'Marketing digital', email: 'lucas@example.com', online: true },
  { id: 'sarah', name: 'Sarah', avatar: 'sarah', role: 'Diseño de marca', email: 'sarah@example.com', online: true },
  { id: 'justin', name: 'Justin', avatar: 'viking', role: 'Redacción', email: 'justin@example.com', online: false },
  { id: 'michael', name: 'Michael', avatar: 'michael', role: 'Análisis de datos', email: 'michael@example.com', online: true },
  { id: 'mark', name: 'Mark', avatar: 'ramie', role: 'Ingeniería backend', email: 'mark@example.com', online: false },
  { id: 'josh', name: 'Josh', avatar: 'jack', role: 'Líder de soporte', email: 'josh@example.com', online: true },
]

const everyone = users.map(u => u.id)
const dm = (id: string, name: string, favorite = false, unread = 0): Conversation =>
  ({ id, name, kind: 'dm', userId: id, memberIds: ['me', id], favorite, unread })

export const conversations: Conversation[] = [
  { id: 'all-hands', name: 'Todo el equipo', kind: 'channel', icon: 'compass', memberIds: everyone, favorite: true, unread: 4 },
  { id: 'marketing', name: 'Marketing', kind: 'channel', icon: 'clover', memberIds: ['me', 'jack', 'david', 'ramie', 'lucas', 'sarah'], favorite: true, unread: 0 },
  dm('sarah', 'Sarah', false, 2),
  dm('justin', 'Justin', true),
  dm('michael', 'Michael', true, 1),
  dm('mark', 'Mark'),
  dm('josh', 'Josh', false, 3),
  { id: 'everything', name: 'General', kind: 'channel', icon: 'compass', memberIds: everyone, favorite: false, unread: 0 },
  { id: 'work', name: 'Trabajo', kind: 'channel', icon: 'clover', memberIds: ['me', 'jack', 'mark', 'ramie', 'josh'], favorite: false, unread: 2 },
  { id: 'design', name: 'Diseño', kind: 'channel', icon: 'heart', memberIds: ['me', 'sarah', 'david', 'justin'], favorite: false, unread: 0 },
  { id: 'engineering', name: 'Ingeniería', kind: 'channel', icon: 'bolt', memberIds: ['me', 'ramie', 'mark', 'michael'], favorite: false, unread: 0 },
]

const replyLines: [string, string][] = [
  ['sarah', '¡Quedaron geniales! La primera se mueve muy suave.'],
  ['lucas', 'Me encanta. ¿Podemos usar animation-1 en la portada del sitio?'],
  ['david', 'Sí, solo pesa 1,2 MB, así que debería cargar rápido.'],
  ['ramie', 'Puedo integrarla esta tarde.'],
  ['jack', 'Buen trabajo, David 👏'],
  ['sarah', '¿La segunda podría repetirse sin la pausa del final?'],
  ['david', 'Claro, recorto los últimos diez cuadros.'],
  ['lucas', 'Los colores combinan perfecto con la campaña.'],
  ['ramie', 'Probado en celular: 60 fps en todos lados.'],
  ['jack', '¿Tenemos una versión sin movimiento?'],
  ['david', 'Buen punto, voy a exportar un cuadro fijo.'],
  ['sarah', 'Yo me encargo del cuadro fijo.'],
  ['lucas', 'El texto del sitio ya está listo.'],
  ['ramie', 'Ya está en pruebas, ¡échenle un ojo!'],
]
const replies: Reply[] = replyLines.map(([userId, text], i) => ({
  id: `r${i}`, userId, text, time: `07:${String(14 + i * 2).padStart(2, '0')} PM`,
}))

const text = (id: string, userId: string, time: string, body: string, extra: Partial<Message> = {}): Message =>
  ({ id, type: 'text', userId, time, text: body, ...extra })
const today = (id: string): Message => ({ id, type: 'divider', userId: '', time: '', text: 'Hoy' })

export const messages: Record<string, Message[]> = {
  'marketing': [
    text('m1', 'jack', 'Ayer a las 07:13 PM', 'Hola, equipo. Les recuerdo preparar sus avances para la reunión semanal de mañana, así hacemos que sea corta y\u00A0eficiente.', {
      meeting: { title: 'Reunión semanal del equipo', date: '23 may', time: '12:00 PM - 01:00 PM' },
    }),
    { id: 'm2', type: 'call', userId: 'ramie', time: 'Hoy a las 07:45 AM', text: 'se unieron a la llamada', participants: ['ramie', 'david', 'lucas'], participantAvatars: ['sarah', 'michael', 'ramie'] },
    today('m3'),
    text('m4', 'david', '07:13 PM', 'Aquí están las últimas animaciones para revisar. Díganme qué les parecen.', {
      files: [
        { id: 'f1', name: 'animation-1.json', meta: '1,2 MB JSON' },
        { id: 'f2', name: 'animation-2.json', meta: '1,2 MB JSON' },
      ],
      replies,
      unreadReplies: 3,
    }),
    text('m5', 'ramie', '07:16 PM', '¿Pueden confirmar que este fragmento de código funciona bien en el sitio?', {
      code: `<script defer="true" src='https://widget.metachat.example/app.js'></script>
<script>
  function run() {
    window.SmartChatBotApp.init({
      theme: "light",
      channel: "marketing"
    })
  }
  run()
</script>`,
    }),
    text('m6', 'lucas', '07:21 PM', 'A mí me funciona. Lo agrego a la página de la campaña.', { reactions: [{ emoji: '🎉', userIds: ['ramie', 'jack'] }, { emoji: '👍', userIds: ['me'] }] }),
  ],
  'all-hands': [
    text('a1', 'jack', 'Ayer a las 04:00 PM', '¡Hola a todo el equipo! La presentación de la reunión general está en la pestaña Documentos.'),
    today('a2'),
    text('a3', 'sarah', '09:12 AM', 'Gracias, Jack, muy buena sesión. La parte del plan quedó clarísima.', { reactions: [{ emoji: '❤️', userIds: ['jack', 'josh', 'mark'] }] }),
    text('a4', 'josh', '09:20 AM', '¿Habrá una grabación para el equipo de soporte?'),
    text('a5', 'jack', '09:24 AM', 'Sí, la comparto aquí antes de la comida.'),
  ],
  'sarah': [today('s0'), text('s1', 'sarah', '10:02 AM', '¡Hola! ¿Tienes cinco minutos para revisar los nuevos colores de la marca?'), text('s2', 'me', '10:05 AM', 'Claro, mándalos.'), text('s3', 'sarah', '10:06 AM', 'Aquí están 🎨', { files: [{ id: 'f3', name: 'colores-marca.fig', meta: '3,4 MB FIG' }] })],
  'justin': [today('j0'), text('j1', 'justin', '11:30 AM', 'Ya está el nuevo título: "Trabajen juntos, estén donde estén".'), text('j2', 'me', '11:34 AM', '¡Me gusta! Corto y claro.')],
  'michael': [today('i0'), text('i1', 'michael', '08:45 AM', 'Los registros subieron 12% esta semana. El reporte está en la carpeta compartida.', { files: [{ id: 'f4', name: 'reporte-semanal.pdf', meta: '840 KB PDF' }] })],
  'mark': [today('k0'), text('k1', 'me', '02:10 PM', '¿Ya está listo el nuevo servicio?'), text('k2', 'mark', '02:18 PM', 'Lo estoy subiendo, dame diez minutos.')],
  'josh': [today('h0'), text('h1', 'josh', '03:01 PM', 'Hoy tres clientes preguntaron por la integración con el calendario.'), text('h2', 'josh', '03:02 PM', '¿Lo podemos agregar al plan?')],
  'everything': [today('e0'), text('e1', 'lucas', '08:00 AM', 'Buenos días a todo el equipo ☀️'), text('e2', 'josh', '08:04 AM', '¡Buenos días! Ya hay café en la cocina.')],
  'work': [today('w0'), text('w1', 'mark', '01:15 PM', 'El lanzamiento es el jueves. Por favor, cierren sus tareas pendientes antes.'), text('w2', 'ramie', '01:22 PM', 'A mí me faltan dos.')],
  'design': [today('d0'), text('d1', 'sarah', '12:40 PM', 'Ya subí los iconos nuevos, todos en una cuadrícula de 24px.', { files: [{ id: 'f5', name: 'iconos-v2.svg', meta: '96 KB SVG' }] })],
  'engineering': [today('g0'), text('g1', 'ramie', '04:30 PM', 'Una pequeña función para la lista de mensajes:', { code: 'const unread = messages.filter(m => m.read === false)\nreturn unread.length' })],
}

export const tasks: Task[] = [
  { id: 't1', title: 'Escribir el anuncio del lanzamiento', status: 'todo', label: 'Contenido', assigneeId: 'justin', due: '26 may', conversationId: 'marketing' },
  { id: 't2', title: 'Cuadro fijo para la versión sin movimiento', status: 'todo', label: 'Diseño', assigneeId: 'sarah', due: '27 may', conversationId: 'marketing' },
  { id: 't3', title: 'Poner el chat en el sitio', status: 'progress', label: 'Web', assigneeId: 'ramie', due: '24 may', conversationId: 'marketing' },
  { id: 't4', title: 'Recortar el ciclo de animation-2', status: 'progress', label: 'Animación', assigneeId: 'david', due: '24 may', conversationId: 'marketing' },
  { id: 't5', title: 'Reporte de resultados de la campaña', status: 'review', label: 'Datos', assigneeId: 'michael', due: '23 may', conversationId: 'marketing' },
  { id: 't6', title: 'Texto del sitio', status: 'done', label: 'Contenido', assigneeId: 'lucas', due: '21 may', conversationId: 'marketing' },
  { id: 't7', title: 'Lista de revisión del lanzamiento', status: 'todo', label: 'Lanzamiento', assigneeId: 'mark', due: '25 may', conversationId: 'work' },
  { id: 't8', title: 'Servicio de búsqueda de mensajes', status: 'review', label: 'Backend', assigneeId: 'mark', due: '24 may', conversationId: 'engineering' },
  { id: 't9', title: 'Iconos v2', status: 'done', label: 'Diseño', assigneeId: 'sarah', due: '20 may', conversationId: 'design' },
]

export const docs: DocItem[] = [
  { id: 'doc-2', kind: 'doc', title: 'Doc 2.0', body: 'Doc 2.0 es nuestro nuevo formato compartido.\n\nObjetivos\n- Un solo lugar para cada decisión\n- Siempre ligado a su canal\n- Fácil de buscar\n\nSiguientes pasos\nTraer aquí el plan de campaña y las notas de las reuniones.', updated: 'Hoy', authorId: 'jack', conversationId: 'marketing' },
  { id: 'brief', kind: 'doc', title: 'Plan de campaña', body: 'Público: equipos pequeños que trabajan a distancia.\n\nMensaje: trabajen juntos, estén donde estén.\n\nCanales: sitio, boletín y redes.', updated: 'Ayer', authorId: 'lucas', conversationId: 'marketing' },
  { id: 'brand', kind: 'doc', title: 'Guía de marca', body: 'Color principal, espacio del logo y reglas de letra.', updated: '20 may', authorId: 'sarah', conversationId: 'design' },
  { id: 'slides', kind: 'doc', title: 'Resumen de la reunión general', body: 'Lo más importante del trimestre y el plan.', updated: '19 may', authorId: 'jack', conversationId: 'all-hands' },
  { id: 'n1', kind: 'note', title: 'Reunión semanal', body: 'Preguntarle a David por el cuadro fijo.\nConfirmar con Jack la fecha del lanzamiento.', updated: 'Hoy', authorId: 'me' },
  { id: 'n2', kind: 'note', title: 'Ideas', body: 'Plantillas para canales nuevos.\nPágina de atajos de teclado.', updated: '18 may', authorId: 'me' },
]

export const notifications: NotificationItem[] = ([
  ['jack', 'te mencionó en', 'Marketing', 'hace 5 min', 'mention', '/chat/marketing'],
  ['sarah', 'te envió un archivo en', 'Mensajes directos', 'hace 12 min', 'activity', '/chat/sarah'],
  ['josh', 'te mencionó en', 'Josh', 'hace 20 min', 'mention', '/chat/josh'],
  ['david', 'respondió a un hilo en', 'Marketing', 'hace 34 min', 'activity', '/chat/marketing'],
  ['ramie', 'compartió código en', 'Marketing', 'hace 41 min', 'activity', '/chat/marketing'],
  ['mark', 'te mencionó en', 'Trabajo', 'hace 1 h', 'mention', '/chat/work'],
  ['michael', 'subió un reporte en', 'Michael', 'hace 2 h', 'activity', '/chat/michael'],
  ['lucas', 'reaccionó a tu mensaje en', 'Marketing', 'hace 2 h', 'activity', '/chat/marketing'],
  ['sarah', 'te mencionó en', 'Diseño', 'hace 3 h', 'mention', '/chat/design'],
  ['jack', 'te invitó a', 'Reunión semanal del equipo', 'hace 4 h', 'activity', '/calendar'],
  ['justin', 'te asignó una tarea en', 'Proyectos', 'hace 5 h', 'activity', '/projects'],
  ['jack', 'editó el documento', 'Doc 2.0', 'Ayer', 'activity', '/docs/doc-2'],
] as const).map(([userId, body, target, time, kind, to], i) => ({
  id: `no${i}`, userId, text: body, target, time, kind, to, read: false, archived: false,
}))

/** Fecha local en formato AAAA-MM-DD, con días de diferencia respecto a hoy. */
export function isoDay(offset = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const events: CalendarEvent[] = [
  { id: 'e1', title: 'Reunión semanal del equipo', date: isoDay(0), start: '12:00', end: '13:00', color: 'violet', conversationId: 'marketing' },
  { id: 'e2', title: 'Revisión de animaciones', date: isoDay(1), start: '10:00', end: '10:30', color: 'blue', conversationId: 'marketing' },
  { id: 'e3', title: 'Plan del lanzamiento', date: isoDay(2), start: '15:00', end: '16:00', color: 'orange', conversationId: 'work' },
  { id: 'e4', title: 'Reunión de diseño', date: isoDay(-2), start: '09:30', end: '10:00', color: 'green', conversationId: 'design' },
  { id: 'e5', title: 'Inicio de campaña', date: isoDay(6), start: '11:00', end: '12:00', color: 'violet', conversationId: 'marketing' },
]

export const integrations: Integration[] = [
  { id: 'meet', name: 'Videollamadas', description: 'Inicia llamadas desde cualquier conversación.', color: 'var(--green)', connected: true },
  { id: 'files', name: 'Archivos en la nube', description: 'Adjunta y consulta archivos compartidos.', color: 'var(--blue)', connected: true },
  { id: 'design', name: 'Herramienta de diseño', description: 'Mira los diseños dentro del chat.', color: 'var(--pink)', connected: false },
  { id: 'code', name: 'Repositorio de código', description: 'Avisos de cambios de código en los canales.', color: 'var(--dark)', connected: true },
  { id: 'crm', name: 'CRM', description: 'Lleva los datos del cliente a tus mensajes.', color: 'var(--orange)', connected: false },
  { id: 'forms', name: 'Formularios', description: 'Junta respuestas y publícalas aquí.', color: 'var(--violet)', connected: false },
]
