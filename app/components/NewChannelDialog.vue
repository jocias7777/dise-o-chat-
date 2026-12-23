<script setup lang="ts">
import type { ChannelIcon } from '~/types'
const { ui, createChannel, toast } = useStore()
const name = ref('')
const icon = ref<ChannelIcon>('hash')
const people = ref<string[]>([])
const icons: ChannelIcon[] = ['hash', 'compass', 'clover', 'bolt', 'heart']
function submit() {
  if (!name.value.trim()) return
  const c = createChannel(name.value, icon.value, people.value)
  ui.newChannel = false
  toast(`Canal ${c.name} creado`)
  navigateTo(`/chat/${c.id}`)
}
</script>

<template>
  <ModalBox title="Nuevo canal" @close="ui.newChannel = false">
    <form class="stack" @submit.prevent="submit">
      <label class="label">Nombre<input v-model="name" class="field" autofocus maxlength="40" placeholder="Lanzamiento de producto"></label>
      <div class="row"><button v-for="(i, n) in icons" :key="i" type="button" class="opt" :class="{ on: icon === i }" :aria-label="`Icono ${n + 1}`" :aria-pressed="icon === i" @click="icon = i"><ChannelBadge :icon="i" :size="22" /></button></div>
      <PeoplePicker v-model="people" />
      <button class="btn dark" :disabled="!name.trim()">Crear canal</button>
    </form>
  </ModalBox>
</template>

<style scoped>.opt { padding: 4px; border-radius: 9px; } .opt.on { box-shadow: 0 0 0 2px var(--focus); }</style>
