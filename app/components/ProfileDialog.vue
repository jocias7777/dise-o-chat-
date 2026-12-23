<script setup lang="ts">
const props = defineProps<{ userId: string }>()
const { ui, user, openDm, reset } = useStore()
const u = computed(() => user(props.userId))
function message() { const id = openDm(u.value.id); ui.profileId = null; navigateTo(`/chat/${id}`) }
function restore() { reset(); ui.profileId = null; navigateTo('/chat/marketing') }
</script>

<template>
  <ModalBox title="Perfil" @close="ui.profileId = null">
    <div class="row who"><UserAvatar :avatar="u.avatar" :size="64" :online="u.online" /><div><b>{{ u.name }}</b> {{ u.status }}<p class="muted">{{ u.role }}</p><p class="muted">{{ u.email }}</p></div></div>
    <button v-if="u.id !== 'me'" class="btn dark" @click="message"><AppIcon name="chat" />Enviar mensaje</button>
    <button v-else class="btn" @click="restore"><AppIcon name="refresh" />Restaurar datos de ejemplo</button>
  </ModalBox>
</template>

<style scoped>.who { gap: 14px; } b { font-weight: 550; font-size: 16px; }</style>
