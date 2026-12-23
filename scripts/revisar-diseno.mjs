// Revisa que todo el proyecto respete DISENO.md. Uso: pnpm diseno
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const raiz = process.argv[2] ?? '.'
const leer = f => readFileSync(join(raiz, f), 'utf8')
const errores = []
const falla = (archivo, linea, mensaje) => errores.push(`${archivo}:${linea}  ${mensaje}`)

const PAQUETES = ['nuxt', 'vue', 'vue-router', '@fontsource-variable/inter', '@fontsource-variable/jetbrains-mono', 'typescript', 'vue-tsc', '@types/node']
const LETRAS = [10.5, 11, 12, 12.5, 12.8, 13, 14, 15, 16, 17, 26]
const RADIOS = [4, 5, 6, 8, 9, 10, 12, 14, 16]
const DIBUJOS = ['AppIcon', 'ChannelBadge', 'AiMark', 'UserAvatar', 'ChatMessage'].map(n => `app/components/${n}.vue`)
const SIN_ENCABEZADO = ['app/pages/index.vue', 'app/pages/chat/[id].vue', 'app/pages/docs/[id].vue', 'app/pages/notes/[id].vue']
// Layout (sección 4 de DISENO.md)
const LAYOUT = 'app/layouts/default.vue'
const CHAT = 'app/pages/chat/[id].vue'
const CAPAS = [5, 10, 15, 19, 20, 40, 90]
const CORTES = ['max-width: 860px', 'max-width: 1100px']
const MEDIDAS = [
  ['app/components/AppRail.vue', '.rail', 'width: 43px'],
  ['app/components/ChatSidebar.vue', '.side', 'width: 239px'],
  ['app/components/ThreadPanel.vue', '.thread', 'width: 320px'],
  ['app/components/PageHeader.vue', '.page-head', 'min-height: 48px'],
  ['app/assets/main.css', '.tabs', 'height: 39px'],
  ['app/assets/main.css', '.tabs', 'justify-content: safe center'],
  ['app/assets/main.css', '.page-body', 'padding: 24px'],
  [LAYOUT, '.window', 'inset: 0'],
  [LAYOUT, '.panel', 'margin: 11.2px 11.2px 11.2px 0'],
]
const COLOR = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(|(?:color|background|border(?:-\w+)?|fill|stroke)\s*:[^;{}]*(?<![-\w'\"])(?:white|black|red|blue|green|gray|grey|orange|purple|violet|pink|yellow)\b(?!-)/gi

const pkg = JSON.parse(leer('package.json'))
for (const n of Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }))
  if (!PAQUETES.includes(n)) falla('package.json', 1, `paquete no aprobado: ${n}. Si el usuario lo autorizó, agrégalo a PAQUETES`)

const tokens = new Set([...leer('app/assets/tokens.css').matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]))
const archivos = readdirSync(join(raiz, 'app'), { recursive: true }).map(f => `app/${String(f).replaceAll('\\', '/')}`).filter(f => /\.(vue|css|ts)$/.test(f))

for (const [f, clase, medida] of MEDIDAS) {
  // Primera regla de esa clase: la de escritorio.
  const css = archivos.includes(f) ? leer(f) : ''
  const regla = css.match(new RegExp(`^\\${clase} \\{([^}]*)\\}`, 'm'))
  const propiedades = (regla?.[1] ?? '').split(';').map(p => p.trim())
  if (!propiedades.includes(medida)) falla(f, regla ? css.slice(0, regla.index).split('\n').length : 1, `medida del layout cambiada: ${clase} debe tener «${medida}»`)
}
for (const pieza of ['<AppRail', '<ChatSidebar', '<main'])
  if (!archivos.includes(LAYOUT) || !leer(LAYOUT).includes(pieza)) falla(LAYOUT, 1, `al layout le falta ${pieza}>`)

for (const f of archivos) {
  if (f === 'app/assets/tokens.css') continue
  // Se borra conservando los saltos de línea, para que el número de línea sea correcto.
  const borrar = (t, re) => t.replace(re, m => m.replace(/[^\n]/g, ' '))
  const todo = leer(f)
  let t = borrar(borrar(todo, /<!--[\s\S]*?-->/g), /\/\*[\s\S]*?\*\//g)
  const dibujo = DIBUJOS.includes(f)
  if (dibujo) t = borrar(t, /<svg[\s\S]*?<\/svg>/g)
  const busca = (re, mensaje) => { for (const m of t.matchAll(re)) falla(f, t.slice(0, m.index).split('\n').length, typeof mensaje === 'function' ? mensaje(m) : mensaje) }

  if (!['ChannelBadge', 'UserAvatar'].some(n => f.endsWith(`${n}.vue`))) {
    busca(COLOR, m => `color directo «${m[0].slice(0, 40)}». Usa var(--…) de tokens.css`)
  }
  busca(/var\((--[\w-]+)/g, m => tokens.has(m[1]) ? '' : `la variable ${m[1]} no existe en tokens.css`)
  busca(/font-size:\s*([\d.]+)(px|rem|em)/g, m => m[2] === 'px' && LETRAS.includes(+m[1]) ? '' : `tamaño de letra fuera de la escala: ${m[1]}${m[2]}`)
  busca(/border-radius:\s*([\d.]+)(px|rem|em)/g, m => m[2] === 'px' && RADIOS.includes(+m[1]) ? '' : `radio fuera de la escala: ${m[1]}${m[2]}`)
  busca(/font-family\s*:/g, 'no cambies la letra: ya viene de main.css')
  busca(/@import|<link\b|https?:\/\/[^\s'"]*(?:fonts|cdn|unpkg|jsdelivr)/g, 'no cargues estilos ni letras externas')
  busca(/(?<![\w.])(?:window\.)?(?:alert|confirm|prompt)\(/g, 'no uses ventanas del navegador: usa UiConfirm o toast()')
  if (f !== 'app/assets/main.css') busca(/!important/g, 'no uses !important')
  if (!dibujo) busca(/<svg\b/g, 'svg suelto: agrega el icono en app/data/icons.ts y usa <AppIcon>')
  if (!f.endsWith('/UiTable.vue')) busca(/<table\b/g, 'usa <UiTable>')
  if (!f.endsWith('/ModalBox.vue')) busca(/<dialog\b/g, 'usa <ModalBox>')
  busca(/<style[^>]*lang=/g, 'solo CSS normal')
  if (f.endsWith('.vue') && f !== 'app/app.vue') busca(/<style(?![^>]*scoped)[^>]*>/g, m => f.endsWith('/PageHeader.vue') ? '' : 'usa <style scoped>')
  busca(/from\s+['"]([^'"]+)['"]/g, m => /^[~.#]/.test(m[1]) || PAQUETES.includes(m[1]) ? '' : `import no aprobado: ${m[1]}`)
  const pagina = f.startsWith('app/pages/')
  if (f !== LAYOUT) {
    if (f.startsWith('app/layouts/')) falla(f, 1, 'solo existe un layout: default.vue')
    busca(/<(?:AppRail|app-rail|ChatSidebar|chat-sidebar)\b/g, 'la barra de iconos y la barra lateral ya las pone el layout')
    busca(/<main\b/g, 'el <main> ya lo pone el layout')
    if (f !== 'app/app.vue') busca(/<(?:NuxtLayout|nuxt-layout)\b|\bsetPageLayout\(|\blayout\s*:\s*(?:false|['"])/g, 'no cambies el layout: todas las pantallas usan el mismo')
    if (!f.endsWith('/UiMenu.vue')) busca(/position:\s*fixed/g, 'position: fixed no se permite: el layout ya resuelve el espacio')
    busca(/\b\d+(?:\.\d+)?[sdl]?v[hw]\b/g, m => f.endsWith('/ModalBox.vue') ? '' : `no uses ${m[0]}: el layout ya resuelve el tamaño`)
  }
  if (!['ChatSidebar', 'ThreadPanel'].some(n => f.endsWith(`/${n}.vue`)))
    busca(/<aside\b/g, /width:\s*320px/.test(t) ? '' : 'un panel lateral debe medir «width: 320px», como ThreadPanel')
  if (pagina && f !== CHAT) busca(/<header\b/g, 'usa <PageHeader> en lugar de <header>')
  if (pagina) [...t.matchAll(/<PageHeader\b/g)].slice(1).forEach(m => falla(f, t.slice(0, m.index).split('\n').length, 'solo un <PageHeader> por pantalla'))
  busca(/z-index:\s*(-?\d+)/g, m => CAPAS.includes(+m[1]) ? '' : `z-index ${m[1]} fuera de la lista de capas`)
  busca(/@media\s*\(((?:min|max)-width:\s*[^)]+)\)/g, m => CORTES.includes(m[1].replace(/:\s*/, ': ')) ? '' : `corte de pantalla no permitido: ${m[1]}`)
  if (pagina && !SIN_ENCABEZADO.includes(f) && !todo.includes('<PageHeader')) falla(f, 1, 'la pantalla debe empezar con <PageHeader>')
}

const reales = errores.filter(e => !/ {2}$/.test(e))
if (reales.length) {
  console.error(`✖ Diseño: ${reales.length} problema(s)\n${reales.join('\n')}\n\nLas reglas están en DISENO.md`)
  process.exit(1)
}
console.log(`✔ Diseño correcto: ${archivos.length} archivos revisados`)
