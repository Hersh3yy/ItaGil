// Title, description, canonical address and the Open Graph / Twitter card for
// one page. Values may be refs or getters, so they follow the fetched content.
export const SITE_NAME = 'Itamar Gilboa'
export const DEFAULT_DESCRIPTION = 'Itamar Gilboa is an artist in Amsterdam whose installations move between art, technology, science and environmental research.'
export const DEFAULT_IMAGE = 'https://bengijzel.ams3.digitaloceanspaces.com/hiren-devs-strapi/c4b38a10f54e45477646f2fda7c87fa2.jpg'

export const usePageSeo = ({ title, description, image, type = 'website' }) => {
  const route = useRoute()
  const siteUrl = useSiteUrl()
  // /projects/ and /projects are one page: always the form without a trailing slash.
  const url = computed(() => `${siteUrl}${route.path.replace(/\/+$/, '')}`)
  const metaDescription = computed(() => toValue(description) || DEFAULT_DESCRIPTION)
  const fullTitle = computed(() => {
    const value = toValue(title)
    return value ? `${value} | ${SITE_NAME}` : `${SITE_NAME}, artist in Amsterdam`
  })
  const ogImage = computed(() => toValue(image) || DEFAULT_IMAGE)

  useSeoMeta({
    title: fullTitle,
    description: metaDescription,
    ogTitle: fullTitle,
    ogDescription: metaDescription,
    ogImage,
    ogUrl: url,
    ogType: type,
    ogSiteName: SITE_NAME,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: metaDescription,
    twitterImage: ogImage
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })

  return { url }
}

// The site address from config, without a trailing slash.
export const useSiteUrl = () => String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')
