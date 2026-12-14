<template>
  <h1 class="sr-only">Itamar Gilboa, artist in Amsterdam</h1>
</template>
<script lang="ts" setup>
definePageMeta({
  layout: "slideshow",
});

const { data: biography } = await useCms('ig-biography')
usePageSeo({
  title: '',
  description: () => plainText(biography.value?.data?.attributes?.Text) ||
    'Itamar Gilboa is an artist in Amsterdam whose installations move between art, technology, science and environmental research.'
})

const person = usePersonSchema()
useJsonLd(() => ({
  ...person,
  description: plainText(biography.value?.data?.attributes?.Text, 500)
}))
</script>
