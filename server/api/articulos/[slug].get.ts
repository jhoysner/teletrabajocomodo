export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const docs = await loadDocs()
  const doc = docs.find((d) => d.slug === slug)
  if (!doc) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada' })
  const related =
    doc.tipo === 'articulo'
      ? docs
          .filter((d) => d.tipo === 'articulo' && d.slug !== doc.slug && d.category === doc.category)
          .slice(0, 4)
          .map(summarize)
      : []
  return { ...doc, related }
})
