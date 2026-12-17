<template>
    <div>
        <h1 class="sr-only">News</h1>
        <div v-for="(article, i) in articles" :key="i" class="max-w-[820px] pb-10">
            <div>
                <a
v-if="article.attributes.URL" :href="article.attributes.URL" target="_blank"
                    class="text-gray-500 text-xl underline">
                    {{ article.attributes.Title }}
                </a>
                <div v-else class="text-gray-500 text-xl">
                    {{ article.attributes.Title }}
                </div>
            </div>
            <div v-for="(image, j) in article.attributes.Images.data" :key="j">
                <ArtworkImage
:src="image.attributes.url" :original="image.attributes" :loading="i || j ? 'lazy' : 'eager'" sizes="100vw sm:100vw md:820px" class="pt-2"
                    :alt="image.attributes.alternativeText || `${article.attributes.Title?.trim()}, image ${j + 1}`" />
            </div>
            <br >
            <hr >
        </div>
    </div>
</template>
<script setup>
const { data: news } = await useCms('news-articles', { required: true })
// Shown in the order of the list in VAMS.
const articles = computed(() => news.value?.data || [])

usePageSeo({
  title: 'News',
  description: () => articles.value.length
    ? `Exhibitions and news of Itamar Gilboa: ${articles.value.slice(0, 3).map(a => a.attributes.Title?.trim()).join(', ')}.`
    : '',
  image: () => articles.value[0]?.attributes?.Images?.data?.[0]?.attributes?.url
})
</script>
