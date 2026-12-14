<template>
  <div class="flex items-center justify-center h-screen relative">
    <button aria-label="Previous slide" @click="previousSlide"
      class="absolute top-1/2 transform -translate-y-1/2 left-4 bg-white bg-opacity-50 p-2 border-none cursor-pointer z-10"><i
        class="fa fa-chevron-left" style="font-size: 2rem;"></i></button>
    <div v-for="(image, index) in shownSlides" :key="index"
      class="absolute w-full h-full duration-700 transition-opacity ease-in-out"
      :class="{ 'opacity-0': index !== currentIndex }">
      <NuxtImg preset="artwork" :src="image.attributes.Image.data.attributes.url" :alt="image.attributes.Image.data.attributes.alternativeText || `Artwork by Itamar Gilboa, slide ${index + 1}`"
        sizes="xs:100vw sm:100vw md:100vw lg:100vw xl:100vw 2xl:100vw" :loading="index === 0 ? 'eager' : 'lazy'" :fetchpriority="index === 0 ? 'high' : 'auto'" class="object-cover w-full h-full"
        @click.prevent="$router.push('/news')" />
    </div>

    <button aria-label="Next slide" @click="nextSlide"
      class="absolute top-1/2 transform -translate-y-1/2 right-4 bg-white bg-opacity-50 p-2 border-none cursor-pointer"><i
        class="fa fa-chevron-right" style="font-size: 2rem;"></i></button>
  </div>
</template>
<script setup>
// Two known slides, shown if VAMS has none, so the landing page is never blank.
const fallbackSlides = [
  'https://bengijzel.ams3.digitaloceanspaces.com/hiren-devs-strapi/c4b38a10f54e45477646f2fda7c87fa2.jpg',
  'https://bengijzel.ams3.digitaloceanspaces.com/hiren-devs-strapi/228532ea9fa688d9db7294b559abdeca.jpg'
].map(url => ({ attributes: { Image: { data: { attributes: { url } } } } }))

const { data: slides } = await useCms('ig-landing-page-slideshow-images')
const apiSlides = computed(() => (slides.value?.data || []).filter(slide => slide.attributes?.Image?.data))
const shownSlides = computed(() => apiSlides.value.length ? apiSlides.value : fallbackSlides)

const currentIndex = ref(0)
const nextSlide = () => { currentIndex.value = (currentIndex.value + 1) % shownSlides.value.length }
const previousSlide = () => { currentIndex.value = (currentIndex.value - 1 + shownSlides.value.length) % shownSlides.value.length }
const handleKeydown = (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'Left') { previousSlide() }
  if (event.key === 'ArrowRight' || event.key === 'Right') { nextSlide() }
}

let timer = null
onMounted(() => {
  timer = setInterval(nextSlide, 4400)
  window.addEventListener('keydown', handleKeydown)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('keydown', handleKeydown)
})
</script>
<style>@import url("//maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css");</style>