<template>
    <div>
        <h1 class="sr-only">Projects</h1>
        <NuxtLink v-for="project in projectList" :key="project.attributes.slug" :to="`/projects/${project.attributes.slug}`">
            <div class="text-2xl text-gray-800 hover:text-gray-400 mb-8">{{ project.attributes.Title }}</div>
        </NuxtLink>
    </div>
</template>
<script setup>
const { data: projects } = await useCms('ig-projects', { required: true })
// Shown in the order of the list in VAMS.
const projectList = computed(() => projects.value?.data || [])

usePageSeo({
  title: 'Projects',
  description: () => projectList.value.length
    ? `Installations, paintings and research projects by Itamar Gilboa: ${projectList.value.slice(0, 5).map(p => p.attributes.Title?.trim()).join(', ')} and more.`
    : '',
  image: () => projectList.value[0]?.attributes?.Images?.data?.[0]?.attributes?.url
})
</script>
