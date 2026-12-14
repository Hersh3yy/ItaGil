// The fixed pages plus one entry per project, read from the same CMS route the
// pages use (cached there for a minute).
const escapeXml = value => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default defineEventHandler(async (event) => {
  const siteUrl = String(useRuntimeConfig(event).public.siteUrl || '').replace(/\/+$/, '')
  // Without the projects the sitemap would shrink to five pages; a 503 makes
  // search engines keep the last good one and try again later.
  const projects = await $fetch('/api/cms/ig-projects').then(r => r.data || []).catch(() => {
    throw createError({ statusCode: 503, statusMessage: 'Content temporarily unavailable' })
  })

  const pages = [
    { path: '', priority: '1.0' },
    { path: '/projects', priority: '0.9' },
    { path: '/biography', priority: '0.8' },
    { path: '/news', priority: '0.7' },
    { path: '/contact', priority: '0.5' },
    ...projects
      .filter(project => project.attributes?.slug)
      .map(project => ({
        path: `/projects/${project.attributes.slug}`,
        priority: '0.8',
        images: (project.attributes.Images?.data || []).map(image => image.attributes.url)
      }))
  ]

  const urls = pages.map(page => [
    '  <url>',
    `    <loc>${escapeXml(siteUrl + page.path)}</loc>`,
    `    <priority>${page.priority}</priority>`,
    ...(page.images || []).map(url => `    <image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`),
    '  </url>'
  ].join('\n'))

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
})
