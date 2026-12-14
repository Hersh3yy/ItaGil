// Title, description, canonical address and the Open Graph / Twitter card for
// one page. Values may be refs or getters, so they follow the fetched content.
export const SITE_NAME = 'Itamar Gilboa'
export const DEFAULT_IMAGE = 'https://bengijzel.ams3.digitaloceanspaces.com/hiren-devs-strapi/c4b38a10f54e45477646f2fda7c87fa2.jpg'

export const usePageSeo = ({ title, description, image, type = 'website' }) => {
  const route = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const url = computed(() => `${siteUrl}${route.path === '/' ? '' : route.path}`)
  const fullTitle = computed(() => {
    const value = toValue(title)
    return value ? `${value} | ${SITE_NAME}` : `${SITE_NAME}, artist in Amsterdam`
  })
  const ogImage = computed(() => toValue(image) || DEFAULT_IMAGE)

  useSeoMeta({
    title: fullTitle,
    description: () => toValue(description),
    ogTitle: fullTitle,
    ogDescription: () => toValue(description),
    ogImage,
    ogUrl: url,
    ogType: type,
    ogSiteName: SITE_NAME,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: () => toValue(description),
    twitterImage: ogImage
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })

  return { url }
}
