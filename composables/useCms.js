// Content from VAMS, fetched during server rendering so the HTML that search
// engines and link previews read already holds the text and images.
// The key is shared, so pages and components asking for the same type
// reuse one request.
//
// `required`: the page is this content. If VAMS cannot be reached, answer
// 503 (try again later) rather than a 404 or an empty page that search
// engines would index.
export const useCms = async (type, { required = false } = {}) => {
  const result = await useFetch(`/api/cms/${type}`, {
    key: `cms-${type}`,
    default: () => ({ data: null })
  })
  if (required && result.error.value) {
    throw createError({ statusCode: 503, statusMessage: 'Content temporarily unavailable', fatal: true })
  }
  return result
}
