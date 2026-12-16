<template>
  <NuxtImg v-if="!failed" preset="artwork" :src="src" :sizes="sizes" @error="failed = true" />
  <img v-else :src="src">
</template>
<script setup>
// A resized WebP picture. One the image service cannot resize (there is a scan of
// 282 megapixels) is shown as the original file instead of a broken picture.
const props = defineProps({
  src: { type: String, required: true },
  sizes: { type: String, required: true }
})
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>
