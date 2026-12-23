<script setup lang="ts">
const props = defineProps<{ kind: 'doc' | 'note', conversationId?: string }>()
const { state, user, createDoc } = useStore()
const list = computed(() => state.docs.filter(d => d.kind === props.kind && (!props.conversationId || d.conversationId === props.conversationId)))
function add() { navigateTo(`/${props.kind}s/${createDoc(props.kind, props.conversationId).id}`) }
</script>

<template>
  <div class="tiles">
    <button class="card tile" @click="add"><AppIcon name="plus" /><span>{{ kind === 'doc' ? 'Nuevo documento' : 'Nueva nota' }}</span></button>
    <NuxtLink v-for="d in list" :key="d.id" :to="`/${d.kind}s/${d.id}`" class="card tile"><AppIcon :name="kind" /><span class="truncate">{{ d.title || 'Sin título' }}</span><span class="muted truncate">{{ d.body || 'Vacío' }}</span><span class="row muted"><UserAvatar :avatar="user(d.authorId).avatar" :size="16" />{{ d.updated }}</span></NuxtLink>
  </div>
</template>
