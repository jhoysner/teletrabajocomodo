import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { site } from '../../site.config'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Feed RSS de las guías. Pinterest lo lee para crear un pin automático por cada guía nueva.
export default defineEventHandler(async (event) => {
  const docs = (await loadDocs())
    .filter((d) => d.tipo === 'articulo')
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || (a.orden ?? 99) - (b.orden ?? 99))
  const pinsDir = resolve(process.cwd(), 'public', 'pins')
  const items = docs
    .map((d) => {
      const pin = existsSync(resolve(pinsDir, `${d.slug}-a.jpg`)) ? `/pins/${d.slug}-a.jpg` : '/og.png'
      const url = `${site.url}/${d.slug}`
      return `    <item>
      <title>${esc(d.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(d.description)}</description>
      <pubDate>${new Date((d.date || '2026-10-16') + 'T09:00:00Z').toUTCString()}</pubDate>
      <enclosure url="${site.url}${pin}" type="image/jpeg" length="0" />
      <media:content url="${site.url}${pin}" medium="image" type="image/jpeg" />
    </item>`
    })
    .join('\n')
  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)}</title>
    <link>${site.url}/</link>
    <description>${esc(site.description)}</description>
    <language>es-ES</language>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
})
