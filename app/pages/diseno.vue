<script setup lang="ts">
import { iconNames } from '~/data/icons'
import type { ChannelIcon } from '~/types'
const { toast, users } = useStore()
const groups = [
  { name: 'Texto', vars: ['ink', 'ink-2', 'text-strong', 'text', 'title', 'soft', 'faint', 'mute'] },
  { name: 'Fondos y líneas', vars: ['surface', 'surface-2', 'surface-3', 'surface-4', 'hover', 'active', 'line', 'line-2', 'line-3'] },
  { name: 'Acentos', vars: ['dark', 'pink', 'green', 'violet', 'blue', 'orange', 'focus', 'ai'] },
]
const badges: ChannelIcon[] = ['compass', 'clover', 'bolt', 'heart', 'hash']
const tones = ['gray', 'violet', 'blue', 'green', 'orange', 'red'] as const
const tab = ref<'all' | 'open'>('all')
const on = ref(true)
const filter = ref(false)
const page = ref(1)
const email = ref('alex')
const modal = ref(false)
const confirm = ref(false)
const columns = [{ key: 'name', label: 'Nombre', sortable: true }, { key: 'role', label: 'Puesto', sortable: true }, { key: 'online', label: 'Estado' }, { key: 'actions', label: '', align: 'right' as const, width: '60px' }]
const rows = computed(() => users.slice((page.value - 1) * 4, page.value * 4))
const menu = [{ label: 'Editar', icon: 'edit' as const, action: () => toast('Editar') }, { label: 'Eliminar', icon: 'trash' as const, danger: true, action: () => { confirm.value = true } }]
</script>

<template>
  <PageHeader icon="grid" title="Sistema de diseño"><button class="btn">Secundario</button><button class="btn dark"><AppIcon name="plus" :size="11" />Principal</button></PageHeader>
  <div class="page-body"><div class="all">
    <section v-for="g in groups" :key="g.name"><h2>{{ g.name }}</h2><div class="colors"><div v-for="v in g.vars" :key="v" class="color"><i :style="{ background: `var(--${v})` }" /><code>--{{ v }}</code></div></div></section>
    <section><h2>Iconos</h2><div class="icons"><div v-for="i in iconNames" :key="i" class="ico"><AppIcon :name="i" :size="18" /><code>{{ i }}</code></div></div></section>
    <section><h2>Insignias y avatares</h2><div class="row wrap"><ChannelBadge v-for="b in badges" :key="b" :icon="b" :size="22" /><AiMark /><UserAvatar v-for="u in users.slice(0, 6)" :key="u.id" :avatar="u.avatar" :online="u.online" /><AvatarGroup :avatars="['sarah', 'michael', 'ramie']" /></div></section>
    <section><h2>Botones</h2><div class="row wrap"><button class="btn dark">Principal</button><button class="btn">Secundario</button><button class="btn danger">Peligro</button><button class="btn dark" disabled>Desactivado</button><button class="pill" :class="{ on: filter }" :aria-pressed="filter" @click="filter = !filter">Filtro</button><button class="icon-btn" aria-label="Favorito"><AppIcon name="star" /></button><UiMenu :items="menu" /></div></section>
    <section><h2>Formulario</h2><div class="form"><UiField label="Correo" :error="email.includes('@') ? '' : 'Escribe un correo válido'"><template #default="{ invalid }"><input v-model="email" class="field" :aria-invalid="invalid"></template></UiField><UiField label="Tipo" hint="Lo puedes cambiar después"><select class="field"><option>Canal</option><option>Mensaje directo</option></select></UiField><UiField label="Notas"><textarea class="field" rows="2" /></UiField><UiSwitch v-model="on" label="Notificaciones" /></div></section>
    <section><h2>Estados y avisos</h2><div class="row wrap"><UiStatus v-for="t in tones" :key="t" :tone="t">{{ t }}</UiStatus></div><UiAlert title="Información">Algo útil que conviene saber.</UiAlert><UiAlert tone="success">Cambios guardados.</UiAlert><UiAlert tone="warning">Tu prueba termina pronto.</UiAlert><UiAlert tone="error" title="No se pudo guardar">Revisa tu conexión e inténtalo de nuevo.</UiAlert></section>
    <section><h2>Pestañas</h2><UiTabs v-model="tab" label="Ejemplo" :items="[{ id: 'all', label: 'Todos' }, { id: 'open', label: 'Abiertos', icon: 'inbox' }]" /></section>
    <section><h2>Tabla</h2><UiTable :columns="columns" :rows="rows"><template #name="{ row }"><span class="row"><UserAvatar :avatar="row.avatar" :size="22" />{{ row.name }}</span></template><template #online="{ row }"><UiStatus :tone="row.online ? 'green' : 'gray'">{{ row.online ? 'En línea' : 'Ausente' }}</UiStatus></template><template #actions><UiMenu :items="menu" /></template></UiTable><UiPagination v-model="page" :total="users.length" :per-page="4" /></section>
    <section><h2>Ventanas, carga y vacío</h2><div class="row wrap"><button class="btn" @click="modal = true">Abrir ventana</button><button class="btn" @click="confirm = true">Abrir confirmación</button><button class="btn" @click="toast('Guardado')">Mostrar aviso</button></div><div class="card tile"><UiSkeleton :lines="3" /></div><div class="card"><UiEmpty title="Todavía no hay proyectos" text="Crea el primero para empezar."><button class="btn dark">Nuevo proyecto</button></UiEmpty></div></section>
  </div></div>
  <ModalBox v-if="modal" title="Ventana" @close="modal = false"><p>Contenido de la ventana.</p></ModalBox>
  <UiConfirm v-if="confirm" title="Eliminar elemento" text="No se puede deshacer." action="Eliminar" danger @close="confirm = false" @confirm="confirm = false; toast('Eliminado')" />
</template>

<style scoped>
.all { display: grid; gap: 32px; max-width: 920px; } section { display: grid; gap: 12px; min-width: 0; } h2 { font-size: 15px; font-weight: 550; } .wrap { flex-wrap: wrap; } .form { display: grid; gap: 12px; max-width: 360px; }
.colors { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 10px; } .color { display: grid; gap: 5px; } .color i { height: 40px; border: 1px solid var(--line-2); border-radius: 10px; }
.icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 6px; } .ico { display: grid; justify-items: center; gap: 7px; padding: 10px 4px; } code { font-size: 11px; line-height: 14px; color: var(--soft); }
</style>
