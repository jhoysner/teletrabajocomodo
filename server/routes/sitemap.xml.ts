import { site, categories } from '../../site.config'

export default defineEventHandler(async (event) => {
  const docs = await loadDocs()
  const urls = [
    { loc: '/', lastmod: undefined as string | undefined },
    { loc: '/temas', lastmod: undefined },
    ...Object.keys(categories).map((c) => ({ loc: `/tema/${c}`, lastmod: undefined })),
    ...docs.map((d) => ({ loc: `/${d.slug}`, lastmod: d.updated || d.date })),
  ]
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${site.url}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
    )
    .join('\n')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
})
