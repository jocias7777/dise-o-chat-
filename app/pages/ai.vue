<script setup lang="ts">
const { state, askAi } = useStore()
const list = ref<HTMLElement>()
const ideas = ['Resumen de Marketing', 'Tareas pendientes', 'Próximas reuniones']
watch(() => state.ai.length, () => nextTick(() => list.value?.scrollTo({ top: list.value.scrollHeight, behavior: 'smooth' })))
</script>

<template>
  <PageHeader icon="chat" title="Magic AI" />
  <div ref="list" class="page-body"><div class="talk"><div v-for="m in state.ai" :key="m.id" class="bubble pre" :class="m.from"><AiMark v-if="m.from === 'ai'" /><p>{{ m.text }}</p></div></div></div>
  <div class="foot"><div class="row"><button v-for="i in ideas" :key="i" class="pill" @click="askAi(i)">{{ i }}</button></div><ChatComposer simple placeholder="Pregúntale a Magic AI" @send="t => askAi(t)" /></div>
</template>

<style scoped>
.talk, .foot { max-width: 720px; width: 100%; margin: 0 auto; } .talk { display: grid; gap: 12px; } .bubble { display: flex; gap: 9px; padding: 10px 13px; border-radius: 14px; max-width: 85%; justify-self: start; border: 1px solid var(--line-2); background: var(--surface); color: var(--text); } .bubble .icon { margin-top: 3px; } .bubble.me { justify-self: end; background: var(--active); color: var(--ink); } .foot { display: grid; gap: 8px; padding: 0 20px 16px; }
</style>
