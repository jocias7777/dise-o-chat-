<script setup lang="ts">
const { ui, openDm, send } = useStore()
const people = ref<string[]>([])
const text = ref('')
function submit() {
  const [id] = people.value
  if (!id) return
  const conv = openDm(id)
  send(conv, text.value)
  ui.newMessage = false
  navigateTo(`/chat/${conv}`)
}
</script>

<template>
  <ModalBox title="Nuevo mensaje" @close="ui.newMessage = false">
    <form class="stack" @submit.prevent="submit">
      <PeoplePicker v-model="people" single />
      <textarea v-model="text" class="field" rows="3" placeholder="Escribe un mensaje (opcional)" aria-label="Mensaje" />
      <button class="btn dark" :disabled="!people.length">{{ text.trim() ? 'Enviar mensaje' : 'Abrir conversación' }}</button>
    </form>
  </ModalBox>
</template>
