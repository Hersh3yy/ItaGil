<template>
  <NuxtImg v-if="!failed" preset="artwork" :src="src" :sizes="sizes" :style="space" @error="failed = true" />
  <img v-else :src="src" :style="space">
</template>
<script setup>
// A resized WebP picture. One the image service cannot resize (there is a scan of
// 282 megapixels) is shown as the original file instead of a broken picture.
const props = defineProps({
  src: { type: String, required: true },
  sizes: { type: String, required: true },
  // The original's size in pixels, for a picture in the flow of the page: its space
  // is kept free while it loads, so the page does not jump.
  original: { type: Object, default: null }
})
const space = computed(() => props.original?.width && props.original?.height
  ? { width: `${props.original.width}px`, aspectRatio: `auto ${props.original.width} / ${props.original.height}` }
  : undefined)
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>
