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
const COLOR = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(|(?:color|background|border(?:-\w+)?|fill|stroke)\s*:[^;{}]*(?<![-\w'\"])(?:white|black|red|blue|green|gray|grey|orange|purple|violet|pink|yellow)\b(?!-)/gi

const pkg = JSON.parse(leer('package.json'))
for (const n of Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }))
  if (!PAQUETES.includes(n)) falla('package.json', 1, `paquete no aprobado: ${n}. Si el usuario lo autorizó, agrégalo a PAQUETES`)

const tokens = new Set([...leer('app/assets/tokens.css').matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]))
const archivos = readdirSync(join(raiz, 'app'), { recursive: true }).map(f => `app/${String(f).replaceAll('\\', '/')}`).filter(f => /\.(vue|css|ts)$/.test(f))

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
  if (f.startsWith('app/pages/') && !SIN_ENCABEZADO.includes(f) && !todo.includes('<PageHeader')) falla(f, 1, 'la pantalla debe empezar con <PageHeader>')
}

const reales = errores.filter(e => !/ {2}$/.test(e))
if (reales.length) {
  console.error(`✖ Diseño: ${reales.length} problema(s)\n${reales.join('\n')}\n\nLas reglas están en DISENO.md`)
  process.exit(1)
}
console.log(`✔ Diseño correcto: ${archivos.length} archivos revisados`)
