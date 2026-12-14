<template>
    <div>
        <h1 class="sr-only">News</h1>
        <div v-for="(article, i) in sortedApiNewsArticles" :key="i" class="max-w-[820px] pb-10">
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
                <NuxtImg
preset="artwork" :src="image.attributes.url" loading="lazy" sizes="xs:100vw sm:100vw md:820px" class="pt-2"
                    :alt="image.attributes.alternativeText || `${article.attributes.Title?.trim()}, image ${j + 1}`" />
            </div>
            <br >
            <hr >
        </div>
    </div>
</template>
<script setup>
const { data: news } = await useCms('news-articles', { required: true })
// Lowest Order first; articles without an Order after.
const sortedApiNewsArticles = computed(() => sortByOrder(news.value?.data, 'asc'))

usePageSeo({
  title: 'News',
  description: () => sortedApiNewsArticles.value.length
    ? `Exhibitions and news of Itamar Gilboa: ${sortedApiNewsArticles.value.slice(0, 3).map(a => a.attributes.Title?.trim()).join(', ')}.`
    : '',
  image: () => sortedApiNewsArticles.value[0]?.attributes?.Images?.data?.[0]?.attributes?.url
})
</script>
