<script setup lang="ts">
const route = useRoute()
</script>

<template><DocEditor :id="String(route.params.id)" kind="note" /></template>
