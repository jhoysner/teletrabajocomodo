export default defineEventHandler(async () => {
  const docs = await loadDocs()
  return docs
    .filter((d) => d.tipo === 'articulo')
    .map(summarize)
    .sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99))
})
