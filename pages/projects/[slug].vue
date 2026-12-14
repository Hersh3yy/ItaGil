<template>
    <div v-if="apiProject" class="max-w-(--breakpoint-2xl)">
        <h1 class="text-bold text-center text-2xl pl-4 pb-4">{{ projectTitle }}</h1>
        <div class="flex flex-col lg:flex-row-reverse">
            <div class="min-w-0 lg:w-1/2 lg:ml-5">
                <iframe
                    v-if="projectVideo"
                    class="mb-8 w-full max-w-[500px] aspect-video"
                    :src="projectVideo"
                    :title="`${projectTitle}, video`"
                    loading="lazy"
                    allow="fullscreen; picture-in-picture"
                    allowfullscreen
                />
                <!-- eslint-disable-next-line vue/no-v-html -- Itamar's own CMS text, light markdown turned into tags -->
                <div class="wrap-break-word whitespace-pre-wrap max-w-lg mb-8" v-html="projectText" />
            </div>
            <image-gallery class="lg:w-1/2 pt-16 md:pt-0" :image-links="projectImages" :title="projectTitle" />
        </div>
    </div>
</template>
<script setup>
const route = useRoute()
const { data: projects } = await useCms('ig-projects')

const apiProject = computed(() =>
  (projects.value?.data || []).find(project => project.attributes.slug === route.params.slug) || null)

if (!apiProject.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const projectTitle = computed(() => apiProject.value?.attributes?.Title?.trim() || '')
const projectText = computed(() => parseText(apiProject.value?.attributes?.Text, { headingClass: 'text-bold' }))
const projectImages = computed(() => apiProject.value?.attributes?.Images?.data || [])

usePageSeo({
  title: projectTitle,
  description: () => plainText(withoutHeading(apiProject.value?.attributes?.Text)),
  image: () => projectImages.value[0]?.attributes?.url,
  type: 'article'
})

// YouTube or Vimeo link to its embeddable player address; anything else is not shown.
const projectVideo = computed(() => {
  const videoLink = apiProject.value?.attributes?.VideoLink || ''
  if (videoLink.includes('youtube.com') || videoLink.includes('youtu.be')) {
    const videoId = videoLink.match(/(?:youtube\.com\/watch\?v=|youtu.be\/)([^&\s]+)/)
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId[1]}`
    }
  }
  const match = videoLink.match(/https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/)
  if (match) {
    return `https://player.vimeo.com/video/${match[1]}`
  }
  return false
})

const person = usePersonSchema()
const { siteUrl } = useRuntimeConfig().public
useJsonLd(() => ({
  '@type': 'VisualArtwork',
  name: projectTitle.value,
  url: `${siteUrl}/projects/${route.params.slug}`,
  description: plainText(withoutHeading(apiProject.value?.attributes?.Text), 500),
  image: projectImages.value.map(image => image.attributes.url),
  ...(projectYear(apiProject.value?.attributes?.Text) ? { dateCreated: projectYear(apiProject.value?.attributes?.Text) } : {}),
  ...(apiProject.value?.attributes?.VideoLink ? { video: { '@type': 'VideoObject', name: projectTitle.value, embedUrl: projectVideo.value || undefined, contentUrl: apiProject.value.attributes.VideoLink } } : {}),
  creator: { '@type': 'Person', '@id': person['@id'], name: person.name, url: person.url }
}))
</script>
