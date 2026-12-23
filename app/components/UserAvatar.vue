<script setup lang="ts">
import type { AvatarKey } from '~/types'
withDefaults(defineProps<{ avatar: AvatarKey, size?: number, online?: boolean }>(), { size: 32, online: false })
// Dibujos trazados sobre la imagen original, por eso cada uno usa su propio viewBox.
const boxes: Record<AvatarKey, string> = {
  jack: '61 100 408 408', viking: '61 69 408 408', ramie: '60 74 408 408',
  sarah: '90 100 390 390', michael: '315 100 390 390', me: '315 100 390 390',
}
</script>

<template>
  <span class="avatar" :class="[`avatar-${avatar}`]" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :viewBox="boxes[avatar]" stroke="#2b3640" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">
      <template v-if="avatar === 'jack'">
        <rect x="61" y="100" width="408" height="408" fill="#fde58a" stroke="none" />
        <path d="M145 520c5-70 25-115 60-130h140c35 20 45 60 50 130z" fill="#8fb4fb" />
        <path d="M212 430l-4 80M340 430l12 80" />
        <path d="M185 240c-20 30 0 80 10 110l60 20 80-60 10-85z" fill="#f9c9ae" />
        <path d="M172 262c10 15 25 25 45 25l5-45z" fill="#f7b3d6" stroke="none" />
        <path d="M198 300c-14-22-52-16-52 14 0 28 26 40 50 30z" fill="#f9c9ae" /><path d="M170 303c12 2 15 10 12 20" />
        <path d="M196 318c18 14 45 18 64 0 20-18 50-30 85-26 25 5 28 30 27 52-3 45-45 66-95 66-60 0-92-35-80-92z" fill="#8ff5c4" />
        <path d="M278 300c2-18 14-26 28-20 14-6 28 0 32 14" fill="#f9c9ae" />
        <path d="M272 272c4-26 48-32 56-10-16 0-34 14-56 10z" fill="#8ff5c4" />
        <path d="M172 226c4-90 150-90 158-34z" fill="#a5e3f7" />
        <path d="M160 246c40-34 110-60 172-58 18 2 20 28 6 34-60-4-118 12-164 44-14 2-18-10-14-20z" fill="#a5e3f7" />
        <circle cx="245" cy="267" r="10" fill="#111" stroke="none" /><circle cx="372" cy="260" r="10" fill="#111" stroke="none" />
      </template>

      <template v-else-if="avatar === 'viking'">
        <foreignObject x="61" y="69" width="408" height="408"><div class="rainbow" /></foreignObject>
        <path d="M205 345l-5 45 145 5-5-55z" fill="#e8c4c0" />
        <path d="M138 490c8-55 30-95 65-112l48 50 22-54 50 44 20-44c25 20 42 60 45 116z" fill="#fbaa94" />
        <path d="M203 350l-6 28 52 50 18-50M330 345l14 28-20 46-26-46M290 380l6 60M208 432l2 50M346 434l-4 50" />
        <circle cx="277" cy="433" r="5" fill="#2b3640" />
        <path d="M190 245c-8 70 20 125 85 122 60-2 84-50 78-115l-14-45z" fill="#8bdcfb" />
        <path d="M200 262c-16-18-54-10-54 22 0 30 30 44 54 28z" fill="#8bdcfb" /><path d="M170 272c14 0 18 10 14 22" />
        <path d="M184 186c10-80 126-88 142-24z" fill="#e8b9b4" />
        <path d="M164 206c50-24 110-38 164-38l12 38c-62 0-120 14-172 44z" fill="#fff3ef" />
        <path d="M150 118c4 34 30 40 42 72-30 8-52-16-42-72zM322 100c0 28-18 34-16 58 26 8 36-22 16-58z" fill="#fff" />
        <g fill="#2b3640" stroke="none"><circle cx="190" cy="222" r="8" /><circle cx="252" cy="202" r="8" /><circle cx="317" cy="188" r="8" /></g>
        <path d="M290 274c10-8 20-4 34-8M296 284c8 4 14 2 20-4" />
        <circle cx="250" cy="257" r="10" fill="#111" stroke="none" /><circle cx="374" cy="243" r="10" fill="#111" stroke="none" />
      </template>

      <template v-else-if="avatar === 'ramie'">
        <rect x="60" y="74" width="408" height="408" fill="#aaa3f5" stroke="none" />
        <path d="M345 215c50-20 90-12 130 0v70c-50-20-90 0-125 40z" fill="#c9c6fb" stroke="none" />
        <path d="M50 330c30 0 60 20 80 60v100H50z" fill="#cfcdfc" stroke="none" />
        <path d="M124 182l5 14 13 5-13 5-5 14-5-14-13-5 13-5zM408 370l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff" stroke="none" />
        <path d="M150 325c-30 0-44 40-46 78 0 14 24 18 26 4 4-30 10-54 30-62z" fill="#c8bff5" />
        <path d="M140 340c-8 50-6 100-4 150h240c4-60-4-110-34-150z" fill="#bfe0fb" />
        <path d="M150 490c-2-60 20-105 50-105s34 50 32 105zM250 395l20 95h70l5-105z" fill="#8ff5b8" stroke="none" />
        <path d="M148 450c4-40 24-68 52-64 24 6 30 50 28 94M250 400c10 25 12 50 12 85M298 380c4 40 2 70 2 100M346 385c4 30 2 60-2 80M356 370c14 25 20 50 22 80" />
        <path d="M170 318c-20 14-14 50 10 58 34 8 60 0 90 34 6-18 12-26 28-32 30-2 58-18 56-44-6-8-14-4-20 0-40 46-110 40-144-12z" fill="#8ff5b8" />
        <path d="M172 262c-14-60 14-118 82-118 66 0 92 50 96 110 6 62-14 114-74 114-46 0-72-26-84-62z" fill="#cbc3f3" />
        <path d="M192 268c-20-16-46 0-44 26 2 24 30 32 48 14" fill="#cbc3f3" /><path d="M172 280c12 2 14 12 10 18M242 244c8 6 18 4 24-6M358 234l16-1" />
        <path d="M284 270c10-20 40-26 66-20 16 4 14 22 0 24-20-6-40-10-66-4z" fill="#e0d0e8" /><path d="M296 262h40" stroke-width="10" />
        <g fill="#2b3640" stroke="none"><circle cx="196" cy="201" r="4" /><circle cx="208" cy="223" r="4" /><circle cx="187" cy="231" r="4" /></g>
      </template>

      <template v-else-if="avatar === 'sarah'">
        <rect x="90" y="100" width="390" height="390" fill="#c3bcf8" stroke="none" />
        <path d="M205 300c-40 10-75 40-72 75 4 28 24 48 50 58l60-40z" fill="#a9e8d8" />
        <path d="M178 320c-14 50-10 100 14 116 40-4 66-40 60-90z" fill="#f59b7c" />
        <path d="M175 500c10-60 50-96 110-100 60 4 96 40 104 100z" fill="#6fe3a4" /><path d="M243 450l-3 45M350 440l10 40" />
        <path d="M212 220c-6 60 0 110 40 140h80l40-150z" fill="#fbb193" />
        <path d="M208 292c-22-10-34 10-26 28 8 14 22 12 32 4z" fill="#fbb193" />
        <path d="M222 322c40-8 70-30 100-28 30 0 56 6 62 30-2 46-34 74-82 74-46-2-76-30-80-76z" fill="#7ef0bb" />
        <path d="M190 290c-8-34-6-66 2-92-6-16-6-30-4-42 12 4 20 14 32 10 26-16 56-6 84-10 34-8 58-6 70-2-4 10 2 16 4 24 6 14 6 26 2 36-50-22-116-20-152 14-14 18-16 40-20 62z" fill="#ee9270" /><path d="M204 214c30-32 100-42 160-22" stroke="#fbc3a6" stroke-width="14" />
        <path d="M285 244c14-14 40-14 52 0" stroke="#4fbf90" stroke-width="12" />
        <circle cx="266" cy="262" r="11" fill="#111" stroke="none" /><circle cx="372" cy="256" r="11" fill="#111" stroke="none" />
      </template>

      <template v-else>
        <rect x="315" y="100" width="390" height="390" fill="#fbe27c" stroke="none" />
        <path d="M370 500c4-60 40-110 90-130h110c44 20 70 60 76 130z" fill="#cfd0fb" />
        <path d="M384 430c20-20 40-16 60 2l4 60h-76z" fill="#8f9cf0" stroke="none" />
        <path d="M494 385l4 110h82l-10-112z" fill="#fff" /><path d="M536 395l6 95M452 385c10 40 24 70 40 105M600 390c-6 40-14 70-24 100" />
        <path d="M440 250c-6 70 24 130 84 130 56 0 82-50 76-110l-24-90-100 10z" fill="#c9bff6" />
        <path d="M442 292c-18-20-42-6-36 20 6 22 26 28 42 14z" fill="#c9bff6" />
        <path d="M434 280c-30-40-26-90 10-104 30-34 84-30 110-4 20 6 28 20 26 30-40-4-80-4-114 14-14 20-14 44-20 68z" fill="#7ce9bd" />
        <path d="M500 380l28 16 28-20" /><circle cx="528" cy="390" r="8" fill="#2b3640" />
        <path d="M484 268c8-10 20-10 26-2" stroke="#8a4fa8" stroke-width="10" /><path d="M560 270c18-4 34 0 40 8M604 252l20-3" />
        <path d="M540 325c12 6 24 4 32-4" />
      </template>
    </svg>
    <i v-if="online" class="online" />
  </span>
</template>

<style scoped>
.avatar { position: relative; display: inline-block; flex: none; vertical-align: middle; }
.avatar svg { display: block; width: 100%; height: 100%; border-radius: 50%; }
.avatar-me svg { filter: hue-rotate(150deg); }
.online { position: absolute; right: 0; bottom: 0; width: 25%; height: 25%; min-width: 5px; min-height: 5px; border-radius: 50%; background: #34c76a; }
.rainbow { width: 408px; height: 408px; background: conic-gradient(from 0deg, #6fe6d0, #b5f0c4 45deg, #f3eee0 75deg, #b99af8 105deg, #df8bf0 140deg, #f3c4ea 185deg, #fbe6d8 220deg, #fbf3b0 265deg, #f0b0e8 310deg, #6fe6d0); }
</style>
