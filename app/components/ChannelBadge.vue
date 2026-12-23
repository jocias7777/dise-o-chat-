<script setup lang="ts">
import type { ChannelIcon } from '~/types'
withDefaults(defineProps<{ icon?: ChannelIcon, size?: number }>(), { icon: 'hash', size: 14 })
const colors: Record<ChannelIcon, [string, string]> = {
  compass: ['#7f66fb', '#5b45e6'],
  clover: ['#48a4ee', '#2583da'],
  bolt: ['#f6b04e', '#e98a2b'],
  heart: ['#f061b5', '#d9328f'],
  hash: ['#42cf8b', '#22a968'],
}
const id = useId()
</script>

<template>
  <svg class="icon" :width="size" :height="size" viewBox="0 0 22 22" aria-hidden="true">
    <defs><linearGradient :id="id" x1="0" y1="0" x2="0" y2="1"><stop :stop-color="colors[icon][0]" /><stop offset="1" :stop-color="colors[icon][1]" /></linearGradient></defs>
    <rect width="22" height="22" rx="5.500" :fill="`url(#${id})`" />
    <template v-if="icon === 'compass'">
      <path d="M10 5.300 16 4.300c1.300-.2 2.100.6 1.900 1.900l-1.100 5.700c-.2.900-.6 1.600-1.300 2.100l-3.800 2.900L6 17.900c-1.300.2-2.100-.6-1.900-1.900l1.100-5.700c.2-.9.6-1.600 1.300-2.100z" fill="#fff" />
      <circle cx="11" cy="11" r="2" fill="none" :stroke="colors.compass[1]" stroke-width="1.200" />
    </template>
    <g v-else-if="icon === 'clover'" fill="#fff">
      <path d="M7.300 4.200a3.100 3.100 0 0 1 3.100 3.100v3.100H7.300a3.100 3.100 0 0 1 0-6.200zM14.700 4.200a3.100 3.100 0 0 1 0 6.200h-3.100V7.300a3.100 3.100 0 0 1 3.100-3.100zM7.300 11.600h3.100v3.100a3.100 3.100 0 1 1-3.100-3.100zM11.600 11.600h3.100a3.100 3.100 0 1 1-3.100 3.100z" />
    </g>
    <path v-else-if="icon === 'bolt'" d="M12.500 3.500 5.500 12.500h4.500l-.8 6 7-9h-4.500z" fill="#fff" />
    <path v-else-if="icon === 'heart'" d="M11 17.500C6 14 4 11.500 4 8.800A3.600 3.600 0 0 1 11 7.300a3.600 3.600 0 0 1 7 1.500c0 2.700-2 5.200-7 8.700z" fill="#fff" />
    <path v-else d="M9 5 7.500 17M14.500 5 13 17M5 8.800h12.500M4.500 13.200H17" stroke="#fff" stroke-width="1.700" stroke-linecap="round" />
  </svg>
</template>
