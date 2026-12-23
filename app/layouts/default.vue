<script setup lang="ts">
const { ui } = useStore()
const route = useRoute()
watch(() => route.fullPath, () => { ui.sidebar = false; ui.catchUp = false })
function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ui.search = !ui.search }
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="window">
    <AppRail />
    <div class="panel">
      <button v-if="ui.sidebar" class="scrim" aria-label="Cerrar menú" @click="ui.sidebar = false" />
      <ChatSidebar :class="{ open: ui.sidebar }" />
      <main class="main"><slot /></main>
    </div>
    <SearchPalette v-if="ui.search" />
    <NewMessageDialog v-if="ui.newMessage" />
    <NewChannelDialog v-if="ui.newChannel" />
    <ProfileDialog v-if="ui.profileId" :user-id="ui.profileId" />
    <CallOverlay v-if="ui.callId" :conversation-id="ui.callId" />
    <div class="toast" :class="{ show: ui.toast }" role="status">{{ ui.toast }}</div>
  </div>
</template>

<style scoped>
.window { position: absolute; inset: 0; display: flex; background: var(--bg-window); }
.panel { position: relative; flex: 1; min-width: 0; display: flex; margin: 11.2px 11.2px 11.2px 0; border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: var(--bg-panel); }
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.scrim { display: none; }
.toast { position: fixed; left: 50%; bottom: 28px; z-index: 90; transform: translate(-50%, 20px); padding: 8px 14px; border-radius: 10px; background: var(--dark); color: var(--on-dark); font-size: 13px; opacity: 0; pointer-events: none; transition: .2s; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (max-width: 860px) {
  .panel { margin: 0; border-radius: 0; border-width: 0 0 0 1px; }
  .scrim { display: block; position: absolute; inset: 0; z-index: 19; background: var(--scrim); }
}
</style>
