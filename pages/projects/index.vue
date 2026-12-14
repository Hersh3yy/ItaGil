<template>
    <div>
        <h1 class="sr-only">Projects</h1>
        <NuxtLink v-for="project in sortedApiProjects" :key="project.attributes.slug" :to="`/projects/${project.attributes.slug}`">
            <div class="text-2xl text-gray-800 hover:text-gray-400 mb-8">{{ project.attributes.Title }}</div>
        </NuxtLink>
    </div>
</template>
<script setup>
const { data: projects } = await useCms('ig-projects')
// Highest Order first; projects without an Order after.
const sortedApiProjects = computed(() => sortByOrder(projects.value?.data, 'desc'))
</script>
