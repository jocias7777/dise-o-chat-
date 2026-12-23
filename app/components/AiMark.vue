<script setup lang="ts">
defineProps<{ white?: boolean }>()
const id = useId()
</script>

<template>
  <svg class="icon" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <defs><linearGradient :id="id"><stop offset=".2" stop-color="#b3a9f7" /><stop offset=".85" stop-color="#eba45c" /></linearGradient></defs>
    <circle cx="12" cy="12" :r="white ? 10.5 : 10" :fill="white ? '#fff' : `url(#${id})`" />
    <path d="M12 6.300c.8 3.600 2.100 4.900 5.700 5.700-3.600.8-4.900 2.100-5.700 5.700-.8-3.600-2.100-4.900-5.700-5.700 3.600-.8 4.900-2.100 5.700-5.700z" :fill="white ? '#c0a9cd' : '#fff'" />
  </svg>
</template>
