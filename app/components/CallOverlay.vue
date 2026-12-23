<script setup lang="ts">
const props = defineProps<{ conversationId: string }>()
const { ui, conversation, user, toast } = useStore()
const conv = computed(() => conversation(props.conversationId))
const people = computed(() => (conv.value?.memberIds ?? ['me']).slice(0, 6).map(user))
const on = reactive({ mic: true, video: false, screen: false })
const names = { mic: 'Micrófono', video: 'Cámara', screen: 'Compartir pantalla' }
const seconds = ref(0)
const timer = setInterval(() => seconds.value++, 1000)
onUnmounted(() => clearInterval(timer))
const clock = computed(() => `${String(Math.floor(seconds.value / 60)).padStart(2, '0')}:${String(seconds.value % 60).padStart(2, '0')}`)
function leave() { ui.callId = null; toast(`Llamada terminada · ${clock.value}`) }
</script>

<template>
  <section class="call" aria-label="Llamada actual">
    <header class="row"><b class="grow truncate">{{ conv?.name }}</b><span class="muted">{{ clock }}</span></header>
    <div class="people"><div v-for="p in people" :key="p.id" class="person"><UserAvatar :avatar="p.avatar" :size="40" /><span class="truncate">{{ p.id === 'me' ? 'Tú' : p.name }}</span></div></div>
    <p v-if="on.screen" class="muted">Estás compartiendo tu pantalla (simulado)</p>
    <footer class="row">
      <button v-for="k in (['mic', 'video', 'screen'] as const)" :key="k" class="ctl" :class="{ off: !on[k] }" :aria-pressed="on[k]" :aria-label="names[k]" :title="names[k]" @click="on[k] = !on[k]"><AppIcon :name="k" /></button>
      <button class="ctl leave" @click="leave">Salir</button>
    </footer>
  </section>
</template>

<style scoped>
.call { position: absolute; right: 26px; bottom: 26px; z-index: 40; width: 270px; display: grid; gap: 12px; padding: 14px; border: 1px solid var(--line-2); border-radius: 16px; background: var(--surface); box-shadow: var(--shadow); }
b { font-weight: 550; } .people { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.person { display: grid; justify-items: center; gap: 4px; padding: 8px 4px; border-radius: 10px; background: var(--surface-4); font-size: 11px; line-height: 14px; } .person .truncate { max-width: 100%; }
.ctl { display: grid; place-items: center; height: 30px; min-width: 34px; border-radius: 9px; background: var(--dark); color: var(--on-dark); } .ctl.off { background: var(--hover); color: var(--ink); }
.leave { flex: 1; background: var(--pink); font-size: 13px; font-weight: 500; }
</style>
