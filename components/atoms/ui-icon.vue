<!-- The three interface icons the site needs, inline, so no icon font is downloaded. -->
<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="inline-block"
    :width="size"
    :height="size"
  >
    <polyline v-if="name === 'chevron-left'" points="15 5 8 12 15 19" />
    <polyline v-else-if="name === 'chevron-right'" points="9 5 16 12 9 19" />
    <g v-else-if="name === 'bars'">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </g>
  </svg>
</template>
<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 32 },
})
</script>
