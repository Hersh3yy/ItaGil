<template>
    <div class="flex flex-col lg:flex-row justify-center items-center lg:items-start">
        <h1 class="sr-only">Biography of Itamar Gilboa</h1>
        <div class="pb-[5%] overflow-hidden max-w-xs lg:mr-10 grow">
            <ArtworkImage v-if="biographyImage" :src="biographyImage" :original="biography.data.attributes.Image.data.attributes" alt="Portrait of Itamar Gilboa" sizes="320px" />
        </div>
        <!-- eslint-disable-next-line vue/no-v-html -- Itamar's own CMS text, light markdown turned into tags -->
        <div class="text-left wrap-break-word whitespace-pre-wrap lg:w-3/4 lg:max-w-2xl lg:pr-7" v-html="biographyText" />
    </div>
</template>
<script setup>
const { data: biography } = await useCms('ig-biography', { required: true })
const biographyText = computed(() => parseText(biography.value?.data?.attributes?.Text, { linkClass: 'underline py-3' }))
const biographyImage = computed(() => biography.value?.data?.attributes?.Image?.data?.attributes?.url || '')

usePageSeo({
  title: 'Biography',
  description: () => plainText(biography.value?.data?.attributes?.Text),
  image: biographyImage,
  type: 'profile'
})

const person = usePersonSchema()
useJsonLd(() => ({
  ...person,
  image: biographyImage.value || undefined,
  description: plainText(biography.value?.data?.attributes?.Text, 500)
}))
</script>
