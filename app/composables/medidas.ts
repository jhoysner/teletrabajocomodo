// Estimaciones antropométricas habituales (±2 cm) a partir de la estatura.
// Se usan en la calculadora de alturas y en el calculador de escritorio elevable.
export const medidas = (h: number) => {
  const asiento = Math.round(h * 0.25 + 1)
  const sentado = Math.round(h * 0.415)
  const dePie = Math.round(h * 0.63)
  // Altura de los ojos sentado (desde el suelo) y borde superior de la pantalla, 2 cm por debajo.
  const pantallaSentado = Math.round(asiento + h * 0.45 - 2)
  // Rango que necesita un escritorio elevable: bajar hasta "sentado" y subir 2 cm por encima de "de pie" (calzado).
  const rangoMin = sentado
  const rangoMax = dePie + 2
  // Patas de dos tramos: típicamente de 71 a 121 cm.
  const tresTramos = rangoMin < 71 || rangoMax > 121
  return { asiento, sentado, dePie, pantallaSentado, rangoMin, rangoMax, tresTramos }
}
