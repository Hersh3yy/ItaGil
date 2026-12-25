// Small helpers shared by the pages: the light markdown the content uses
// and plain text for meta descriptions.

// **bold**, ### heading and [label](url), the only markdown the content uses.
// The line breaks after a heading go: the text keeps its breaks, and the heading brings its own space.
export const parseText = (text = '', { linkClass = 'underline' } = {}) => (text || '')
  .replace(/\[([^[]+)\]\(([^()]+)\)/g, `<a href="$2" class="${linkClass}">$1</a>`)
  .replace(/###\s(.+)$[\r\n]*/gm, '<h2 class="text-xl font-bold mb-2">$1</h2>')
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

// A project text opens with a bold heading like **FOOD CHAIN PROJECT (2013-PRESENT)**.
// Without it, the rest makes a better meta description.
export const withoutHeading = (text = '') => (text || '').replace(/^\s*\*\*[^*]+\*\*\s*/, '')

// The first year in that heading, e.g. "2013" from "(2013-PRESENT)".
export const projectYear = (text = '') => (text || '').match(/^\s*\*\*[^*]*?\((\d{4})/)?.[1] || null
