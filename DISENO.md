# Design guide

**The whole project looks the same.** A new module must look as if it was built the same day, by the same person, as the chat.
This guide is mandatory for any person or bot that touches the interface.

- Live showcase of every piece: run `pnpm dev` and open `http://localhost:3055/diseno`
- Automatic check: `pnpm revisar`

## 1. Rules that are never broken

1. **Reuse before creating.** Look in section 6 first. If the piece exists, use it.
2. **Do not install libraries** for components, icons, styles or fonts (Tailwind, Nuxt UI, Vuetify, Lucide, etc.) without the user's permission.
3. **Do not write colors.** No `#fff`, `rgb()` or `white`. Only `var(--name)` from `app/assets/tokens.css`.
4. **No loose SVGs and no emojis as icons.** Only `<AppIcon name="…" />`.
5. **Do not change shared pieces** to fix a single module: that changes the whole project. If something is missing, ask.
6. **Do not use `alert()`, `confirm()` or `prompt()`.** Use `toast()` or `<UiConfirm>`.
7. **Do not use** `!important`, SCSS, or `<style>` without `scoped`.
8. **Do not rebuild the layout.** The rail, the sidebar and the panel already exist (section 4). A module only fills the content area.
9. **Do not disable or edit the check** to make it pass. Fix the code.

## 2. Look and feel

Clean, light, compact and calm. Almost everything is white and gray; color is reserved for what matters.

- Thin 1px borders in very light gray. Shadows are barely visible.
- A single primary action (dark button) per screen or dialog.
- Pink is for counters and dangerous actions. The `--ai` gradient is only for AI features.
- There is only a light theme.
- **All interface text is in Spanish**: short, informal ("tú"), with a capital letter only at the start: `Nuevo canal`, not `Nuevo Canal`. Always use the same words: Guardar, Cancelar, Eliminar, Editar, Buscar, Nuevo.
- Code (variables, types, files, routes) and documentation are in English.

## 3. Values

### Colors (`app/assets/tokens.css`)

| Use | Variable |
|---|---|
| Main text | `--ink` |
| Reading text | `--text` |
| Small section title | `--title` |
| Secondary text and action icons | `--soft` |
| Help text, dates | `--faint` |
| Text on dark background | `--on-dark` |
| Background of card, field or dialog | `--surface` |
| Slightly gray backgrounds | `--surface-2`, `--surface-3`, `--surface-4` |
| Mouse over / selected | `--hover` / `--active` |
| Divider / border of a piece | `--line` / `--line-2` |
| Primary action | `--dark-grad`, `--dark` |
| Counter, danger | `--pink` |
| Success, online | `--green` |
| Favorite | `--orange` |
| Link, mention | `--violet` |
| File | `--blue` |
| Keyboard focus | `--focus` |

For states always use the background + text pair: `--green-bg` with `--green-text`. Available in `gray`, `violet`, `blue`, `green`, `orange` and `red`.

Fixed meaning: green = success or active · orange = pending or warning · red = error or overdue · blue = in progress · violet = information · gray = inactive or draft.

### Typography

Inter for everything and JetBrains Mono only for code. Both are already set: do not declare `font-family`.

| Use | Size | Weight |
|---|---|---|
| Normal text, menus, fields | 14px | 450 (default) |
| Buttons, labels, secondary text | 13px | 450–500 |
| Status, help | 12px | 500 |
| Counters | 10.5–11px | 500–600 |
| Dialog or section title | 15px | 550 |
| Large document title | 26px | 550 |

### Spacing, radius and height

- **Spacing:** 4, 6, 8, 12, 16, 24 and 32px. Between icon and text, 6px. Between cards, 12px. Screen padding, 24px.
- **Radius:** 6 status · 8 button and row · 9 field · 10 alert · 12 menu · 14 card · 16 dialog.
- **Height:** 23 filter · 28 button and menu row · 32 field · 36 table header · 44 table row · 48 screen header.
- **Shadows:** `--shadow-1` card · `--shadow-2` floating bar · `--shadow` dialog and menu.
- **Mobile:** the breakpoint is `@media (max-width: 860px)`. Nothing may overflow at 390px wide.

## 4. Layout

`app/layouts/default.vue` wraps every screen automatically. **A page never renders the rail, the sidebar or the panel**: it only returns its header and its content.

```
.window                full screen
├─ AppRail             43px · main modules
└─ .panel              rounded white panel, fills the rest
   ├─ ChatSidebar      239px · secondary navigation
   └─ main.main        flexible · the page goes here
      ├─ PageHeader    48px · fixed
      ├─ UiTabs        39px · fixed, optional
      └─ .page-body    flexible · the only part that scrolls
```

| Area | File | Measures and style |
|---|---|---|
| Window | `layouts/default.vue` | Full screen, no outer frame. Background `--bg-window` |
| Rail | `components/AppRail.vue` | 43px wide. Logo on top, 28px buttons with 14px icons, profile at the bottom. Icons only: each one needs `title` and `aria-label`. Active: `--active` |
| Panel | `layouts/default.vue` | 11.2px margin on top, right and bottom, none on the left. Radius 14, border `--line`, background `--bg-panel` |
| Sidebar | `components/ChatSidebar.vue` | 239px wide, right border `--line`. Rows of 28px with 14px icon and 6px gap |
| Main | `layouts/default.vue` | Flex column that takes the remaining width |
| Side panel | `components/ThreadPanel.vue` | 320px, to the right of the content, left border `--line`, 44px header with a close button |

### Sidebar

Fixed order: title and compose button · filters · main links · Favoritos · Mensajes directos · Canales.

- Section title: 13px, `--title`, 24px high, with 16px above it.
- Hover on any row and current page in the main links: `--surface-4`. The open conversation is not highlighted.
- Counters: pink, only for unread items.
- Only the list scrolls; title and filters stay fixed.

### Screen header

- Every module uses `<PageHeader icon title>`. Icon and title on the left, actions on the right.
- Action order: filters, secondary buttons, icon buttons, and the primary action always last.
- Only the conversation has a different header: a 38px breadcrumb (`Chat / Marketing / Conversación`) in `pages/chat/[id].vue`. Do not copy it to other modules.

### Tabs

- Use `<UiTabs>` directly under the header, outside `page-body`. For tabs that are links, use the `tabs`, `tab` and `sep` classes as in `pages/chat/[id].vue`.
- **Centered.** The active tab has dark text and a dark line below. No background and no outline.

### Scroll

- The page itself never scrolls. Only `.page-body` or an internal list does.
- A flex child that scrolls needs `min-height: 0`; one that truncates text needs `min-width: 0`.

### Which structure to use

| Screen | Structure | Example |
|---|---|---|
| List or table | `PageHeader` + `page-body` with search, `UiTable` and `UiPagination` | Template in section 7 |
| Cards | `PageHeader` + `page-body` with `tiles` | `pages/people.vue` |
| Board | `PageHeader` + `page-body` with columns | `pages/projects.vue` |
| Calendar | `PageHeader` + `page-body` with grid | `pages/calendar.vue` |
| Document | `PageHeader` + `page-body` with a centered 680px sheet | `components/DocEditor.vue` |
| Conversation | Fixed header, scrolling list, fixed composer at the bottom | `pages/chat/[id].vue` |
| Create or edit | `ModalBox` (420px) over the current screen, not a new page | `components/EventDialog.vue` |
| Detail next to a list | Side panel of 320px | `components/ThreadPanel.vue` |

### Mobile (860px or less)

- The rail stays. The sidebar hides and opens over the content with the menu button, which `PageHeader` already includes.
- The panel loses its margin and its radius.
- The side panel floats over the content from 1100px down.

### Layers

`5` summary over the chat · `10` composer menus · `15` side panel · `19` sidebar backdrop · `20` sidebar · `40` call · `90` toast. Dialogs and `UiMenu` are always on top without `z-index`. Do not invent other values.

### Not allowed

- A second sidebar, rail or global header, or a different layout for one module.
- Changing the width of the rail, the sidebar or the side panel.
- `100vh`, `position: fixed` or outer margins in a page: the layout already solves the size.

## 5. Icons

```vue
<AppIcon name="calendar" />
<AppIcon name="plus" :size="11" />
```

- 14px by default · 11–12px inside buttons · 18–22px only in empty states.
- They inherit the text color. Do not color them separately.
- One meaning, one icon: `trash` always means delete and `edit` always means edit.

| Group | Names |
|---|---|
| Navigation | `home` `search` `chat` `grid` `inbox` `note` `doc` `people` `notification` `projects` `mention` `calendar` `chart` `card` `settings` |
| Actions | `plus` `edit` `trash` `copy` `reply` `send` `filter` `download` `upload` `refresh` `link` `more` `close` `check` `logout` |
| Arrows | `left` `right` `up` `down` `menu` |
| Objects | `star` `eye` `lock` `user` `clip` `code` `at` `smile` `phone` `video` `mic` `screen` |
| Alerts | `info` `warning` |

**If an icon is missing**, add it to `app/data/icons.ts` and to this table:
- 24×24 canvas, with the drawing between 1.5 and 22.5.
- Lines only (`d`), no fill, with rounded corners of about 5.5 on large squares.
- `AppIcon` sets the stroke width. Dots go in `dots`.
- Compare it in `/diseno` next to the others: it must have the same visual weight.

Other drawings: `<ChannelBadge icon="clover" />` for channels, `<UserAvatar avatar="jack" online />` for people, `<AvatarGroup>` for groups and `<AiMark />` for AI.

## 6. Pieces: what to use for each thing

Components are not imported: Nuxt loads them automatically.

### Classes (`app/assets/main.css`)

| I need | Use |
|---|---|
| Normal button | `<button class="btn">` |
| Primary action | `<button class="btn dark">` |
| Dangerous action | `<button class="btn danger">` |
| Icon-only button | `<button class="icon-btn" aria-label="…">` |
| Toggle filter | `<button class="pill" :class="{ on }" :aria-pressed="on">` |
| Input, select or long text | `class="field"` on `input`, `select` or `textarea` |
| Card | `class="card"`; with padding, `class="card tile"` |
| Card grid | `class="tiles"` |
| Items in a row / in a column | `class="row"` / `class="stack"` |
| Fill the free space | `class="grow"` |
| Secondary / truncated text | `class="muted"` / `class="truncate"` |
| Screen content | `class="page-body"` |

### Components

| I need | Component |
|---|---|
| Screen header | `<PageHeader icon title>` with the buttons inside |
| Dialog | `<ModalBox title @close>` |
| Confirm something | `<UiConfirm title text action danger @confirm @close>` |
| Field with label and error | `<UiField label error hint>` |
| Turn on or off | `<UiSwitch v-model label>` |
| Table | `<UiTable :columns :rows loading clickable @open>` |
| Table pages | `<UiPagination v-model :total :per-page>` |
| Three-dot menu | `<UiMenu :items>` |
| Tabs | `<UiTabs v-model :items label>` |
| Status | `<UiStatus tone="green">Activo</UiStatus>` |
| Alert inside the screen | `<UiAlert tone title>` |
| Brief notice | `toast('Guardado')`, from `useStore()` |
| Empty screen or list | `<UiEmpty icon title text>` |
| Loading | `<UiSkeleton :lines="3" />` |
| Pick people | `<PeoplePicker v-model>` |
| Text with mentions and links | `<RichText :text>` |
| Code | `<CodeBlock :code>` |

Real examples of the shared pieces are in `app/pages/diseno.vue`.

## 7. New module

1. Types in `app/types/index.ts` and mock data in `app/data/mock.ts`.
2. Add the data to `seed()` in `app/composables/useStore.ts`. It is saved automatically from there.
3. Screen in `app/pages/<module>.vue`, starting from the template.
4. Link in `AppRail.vue` (main module) or in `nav` inside `ChatSidebar.vue` (secondary).
5. Anything repeated in two screens moves to `app/components/`.
6. Run `pnpm revisar`.

### Screen template

```vue
<script setup lang="ts">
interface Client { id: string, name: string, city: string, active: boolean }

const { toast, uid } = useStore()
const clients = ref<Client[]>([
  { id: '1', name: 'Northwind', city: 'Madrid', active: true },
  { id: '2', name: 'Contoso', city: 'Lima', active: false },
])
const query = ref('')
const onlyActive = ref(false)
const page = ref(1)
const perPage = 10
const editing = ref<Client | null>(null)
const deleting = ref<Client | null>(null)
const error = ref('')

const columns = [
  { key: 'name', label: 'Nombre', sortable: true },
  { key: 'city', label: 'Ciudad', sortable: true },
  { key: 'active', label: 'Estado' },
  { key: 'actions', label: '', align: 'right' as const, width: '60px' },
]
const found = computed(() => clients.value.filter(c => (!onlyActive.value || c.active) && c.name.toLowerCase().includes(query.value.trim().toLowerCase())))
const rows = computed(() => found.value.slice((page.value - 1) * perPage, page.value * perPage))
watch([query, onlyActive], () => { page.value = 1 })

function open(client?: Client) {
  error.value = ''
  editing.value = client ? { ...client } : { id: uid(), name: '', city: '', active: true }
}
function save() {
  const item = editing.value
  if (!item) return
  if (!item.name.trim()) { error.value = 'Escribe un nombre'; return }
  const i = clients.value.findIndex(c => c.id === item.id)
  if (i < 0) clients.value.push(item)
  else clients.value[i] = item
  editing.value = null
  toast('Cliente guardado')
}
function remove() {
  clients.value = clients.value.filter(c => c.id !== deleting.value?.id)
  deleting.value = null
  page.value = 1
  toast('Cliente eliminado')
}
</script>

<template>
  <PageHeader icon="people" title="Clientes">
    <button class="btn dark" @click="open()"><AppIcon name="plus" :size="11" />Nuevo cliente</button>
  </PageHeader>

  <div class="page-body stack content">
    <div class="row">
      <input v-model="query" class="field search" placeholder="Buscar clientes" aria-label="Buscar clientes">
      <button class="pill" :class="{ on: onlyActive }" :aria-pressed="onlyActive" @click="onlyActive = !onlyActive">Activos</button>
    </div>

    <UiTable :columns="columns" :rows="rows" clickable empty-title="No se encontraron clientes" @open="open">
      <template #active="{ row }"><UiStatus :tone="row.active ? 'green' : 'gray'">{{ row.active ? 'Activo' : 'Inactivo' }}</UiStatus></template>
      <template #actions="{ row }">
        <UiMenu :items="[{ label: 'Editar', icon: 'edit', action: () => open(row) }, { label: 'Eliminar', icon: 'trash', danger: true, action: () => { deleting = row } }]" />
      </template>
    </UiTable>
    <UiPagination v-model="page" :total="found.length" :per-page="perPage" />
  </div>

  <ModalBox v-if="editing" title="Cliente" @close="editing = null">
    <form class="stack" @submit.prevent="save">
      <UiField label="Nombre" :error="error"><template #default="{ invalid }"><input v-model="editing.name" class="field" autofocus :aria-invalid="invalid"></template></UiField>
      <UiField label="Ciudad"><input v-model="editing.city" class="field"></UiField>
      <UiSwitch v-model="editing.active" label="Activo" />
      <button class="btn dark">Guardar</button>
    </form>
  </ModalBox>

  <UiConfirm v-if="deleting" title="Eliminar cliente" :text="`${deleting.name} se eliminará.`" action="Eliminar" danger @close="deleting = null" @confirm="remove" />
</template>

<style scoped>
.content { align-content: start; }
.search { max-width: 260px; }
</style>
```

## 8. New shared piece

Only if nothing similar exists in section 6 and it will be used in more than one place. Ask the user first.

1. Create it in `app/components/ui/Ui<Name>.vue`, with variables from `tokens.css`.
2. It must work with the keyboard and have these states: normal, hover, focus, disabled and error if it applies.
3. Add it to `app/pages/diseno.vue` and to the table in section 6.

## 9. Before saying it is done

- [ ] `pnpm revisar` finishes without errors.
- [ ] I opened the screen in the browser and compared it with `/chat/marketing`.
- [ ] It looks right at 1440px and at 390px.
- [ ] I tested the states: with data, empty, loading and with an error.
- [ ] Icon-only buttons have an `aria-label`.
- [ ] There is a single primary action per screen.
- [ ] Everything that can be deleted asks for confirmation.
- [ ] All interface text is in Spanish.

The automatic check detects wrong colors, sizes, radius, icons, libraries and pieces. It also protects the layout: fixed measures, a single rail, sidebar and header, allowed layers and breakpoints. It does **not** detect badly arranged content: you have to look at it.
