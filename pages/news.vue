<template>
    <div>
        <h1 class="sr-only">News</h1>
        <div v-for="(article, i) in sortedApiNewsArticles" :key="i" class="max-w-[820px] pb-10">
            <div>
                <a v-if="article.attributes.URL" :href="article.attributes.URL" target="_blank"
                    class="text-gray-500 text-xl underline">
                    {{ article.attributes.Title }}
                </a>
                <div v-else class="text-gray-500 text-xl">
                    {{ article.attributes.Title }}
                </div>
            </div>
            <div v-for="(image, j) in article.attributes.Images.data" :key="j">
                <img :src="image.attributes.url" class="pt-2" />
            </div>
            <br />
            <hr />
        </div>
    </div>
</template>
<script setup>
const { data: news } = await useCms('news-articles')
// Lowest Order first; articles without an Order after.
const sortedApiNewsArticles = computed(() => sortByOrder(news.value?.data, 'asc'))

usePageSeo({
  title: 'News',
  description: () => `Exhibitions and news of Itamar Gilboa: ${sortedApiNewsArticles.value.slice(0, 3).map(a => a.attributes.Title?.trim()).join(', ')}.`,
  image: () => sortedApiNewsArticles.value[0]?.attributes?.Images?.data?.[0]?.attributes?.url
})
</script>
