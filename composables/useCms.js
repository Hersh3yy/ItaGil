// Content from VAMS, fetched during server rendering so the HTML that search
// engines and link previews read already holds the text and images.
// The key is shared, so pages and components asking for the same type
// reuse one request.
export const useCms = type => useFetch(`/api/cms/${type}`, {
  key: `cms-${type}`,
  default: () => ({ data: null })
})
