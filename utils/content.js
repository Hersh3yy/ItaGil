// Small helpers shared by the pages: the light markdown the content uses,
// plain text for meta descriptions, and the two sort orders the site uses.

// **bold**, ### heading and [label](url), the only markdown the content uses.
export const parseText = (text = '', { linkClass = 'underline', headingClass = '' } = {}) => (text || '')
  .replace(/\[([^[]+)\]\(([^()]+)\)/g, `<a href="$2" class="${linkClass}">$1</a>`)
  .replace(/###\s(.+)$/gm, headingClass ? `<h3 class="${headingClass}">$1</h3>` : '<h3>$1</h3>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

// Plain text, cut at a word boundary: for meta descriptions.
export const plainText = (text = '', max = 160) => {
  const plain = (text || '')
    .replace(/\[([^[]+)\]\([^()]+\)/g, '$1')
    .replace(/[#*_>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (plain.length <= max) { return plain }
  const cut = plain.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : cut.length)}…`
}

const hasOrder = item => item?.attributes?.Order !== undefined && item.attributes.Order !== null &&
  item.attributes.Order !== '' && item.attributes.Order !== 0

// Items with an Order first (sorted by `compare`), items without one after, in API order.
export const sortByOrder = (items = [], direction = 'asc') => {
  const list = Array.isArray(items) ? items : []
  const ordered = list.filter(hasOrder)
  const rest = list.filter(item => !hasOrder(item))
  ordered.sort((a, b) => {
    const diff = parseInt(a.attributes.Order, 10) - parseInt(b.attributes.Order, 10)
    return direction === 'asc' ? diff : -diff
  })
  return [...ordered, ...rest]
}

// A project text opens with a bold heading like **FOOD CHAIN PROJECT (2013-PRESENT)**.
// Without it, the rest makes a better meta description.
export const withoutHeading = (text = '') => (text || '').replace(/^\s*\*\*[^*]+\*\*\s*/, '')

// The first year in that heading, e.g. "2013" from "(2013-PRESENT)".
export const projectYear = (text = '') => (text || '').match(/^\s*\*\*[^*]*?\((\d{4})/)?.[1] || null
