export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const docs = await loadDocs()
  const doc = docs.find((d) => d.slug === slug)
  if (!doc) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada' })
  // Relacionados: primero del mismo tema; si hay pocos, se completa con otros temas.
  const others = docs
    .filter((d) => d.tipo === 'articulo' && d.slug !== doc.slug)
    .sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99))
  const related =
    doc.tipo === 'articulo'
      ? [...others.filter((d) => d.category === doc.category), ...others.filter((d) => d.category !== doc.category)]
          .slice(0, 4)
          .map(summarize)
      : []
  return { ...doc, related }
})
