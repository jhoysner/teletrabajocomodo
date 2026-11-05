import { Marked, type Tokens } from 'marked'
import { site } from '../../site.config'

export interface Doc {
  slug: string
  tipo: 'articulo' | 'pagina'
  title: string
  description: string
  category?: string
  date?: string
  updated?: string
  orden?: number
  image?: string
  tool?: string
  readingMinutes: number
  toc: { id: string; text: string }[]
  html: string
}

export type DocSummary = Omit<Doc, 'html' | 'toc'>

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// Enlaces escritos como [texto](amazon:búsqueda) se convierten en una búsqueda de Amazon.es
// con tu ID de afiliado (si está configurado) y los atributos que exige Google para enlaces patrocinados.
export function amazonUrl(query: string) {
  const u = new URL('https://www.amazon.es/s')
  u.searchParams.set('k', query.trim())
  if (site.amazonTag) u.searchParams.set('tag', site.amazonTag)
  return u.toString()
}

function render(md: string) {
  const toc: { id: string; text: string }[] = []
  const used = new Set<string>()
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading(this: any, { tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens)
        let id = slugify(text)
        while (used.has(id)) id += '-2'
        used.add(id)
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, '').replace(/^\d+\.\s+/, '') })
        return `<h${depth} id="${id}">${text}</h${depth}>\n`
      },
      link(this: any, { href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens)
        if (href.startsWith('amazon:')) {
          const cls = title === 'boton' ? 'amz amz-btn' : 'amz'
          return `<a class="${cls}" href="${amazonUrl(decodeURIComponent(href.slice(7)))}" rel="sponsored nofollow noopener" target="_blank">${text}</a>`
        }
        const ext = /^https?:\/\//.test(href) && !href.startsWith(site.url)
        return `<a href="${href}"${ext ? ' rel="noopener" target="_blank"' : ''}>${text}</a>`
      },
      table(this: any, token: Tokens.Table) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join('')
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`)
          .join('')
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`
      },
    },
  })
  const html = marked.parse(md) as string
  return { html, toc }
}

// Encabezado sencillo "clave: valor" por línea. Admite dos puntos dentro del valor.
function parseFrontmatter(src: string): Record<string, any> {
  const out: Record<string, any> = {}
  for (const line of src.split('\n')) {
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim()
    let val: any = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    if (/^\d+$/.test(val)) val = Number(val)
    out[key] = val
  }
  return out
}

function parseDoc(slug: string, raw: string): Doc {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error(`Falta el encabezado (frontmatter) en ${slug}.md`)
  const fm = parseFrontmatter(m[1])
  // Las búsquedas de Amazon llevan espacios; se codifican para que Markdown las reconozca como enlace.
  const body = m[2].replace(/\]\(amazon:([^)"]+?)(\s+"boton")?\)/g, (_, q, b) => `](amazon:${encodeURIComponent(q.trim())}${b || ''})`)
  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const { html, toc } = render(body)
  return {
    slug,
    tipo: fm.tipo === 'pagina' ? 'pagina' : 'articulo',
    title: fm.title,
    description: fm.description,
    category: fm.category,
    date: fm.date ? String(fm.date) : undefined,
    updated: fm.updated ? String(fm.updated) : undefined,
    orden: fm.orden,
    // Miniatura para tarjetas: la indicada en el encabezado o la primera ilustración del texto.
    image: fm.image || body.match(/\/img\/[a-z0-9-]+\.svg/)?.[0],
    tool: fm.tool || undefined,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    toc,
    html,
  }
}

export async function loadDocs(): Promise<Doc[]> {
  const storage = useStorage('assets:content')
  const keys = (await storage.getKeys()).filter((k) => k.endsWith('.md'))
  const docs: Doc[] = []
  for (const key of keys) {
    const raw = (await storage.getItem(key)) as string | Buffer
    const text = typeof raw === 'string' ? raw : Buffer.from(raw as any).toString('utf8')
    docs.push(parseDoc(key.replace(/\.md$/, ''), text.replace(/\r\n/g, '\n')))
  }
  return docs
}

export const summarize = ({ html, toc, ...rest }: Doc): DocSummary => rest
