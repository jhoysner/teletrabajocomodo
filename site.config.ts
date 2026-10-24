// Configuración general del sitio. Lo que cambies aquí se aplica en todas las páginas.
export const site = {
  name: 'Teletrabajo Cómodo',
  url: 'https://teletrabajocomodo.com',
  description:
    'Guías claras para montar tu puesto de teletrabajo en casa: alturas, escritorios elevables, sillas ergonómicas y brazos de monitor, con medidas reales.',
  author: 'Jhoysner Corona',
  authorBio:
    'Ingeniero en informática y programador con más de diez años de experiencia, muchas horas al día frente a una pantalla. Escribe estas guías con las medidas y comprobaciones que le habría gustado tener al montar su propio puesto.',
  // Pon aquí la ruta de tu foto (por ejemplo /img/autor.webp) y se mostrará en la caja de autor.
  authorPhoto: '/img/autor.webp',
  email: 'contacto@teletrabajocomodo.com',

  // Tu ID de Afiliados de Amazon.es (por ejemplo "teletrabajoc-21").
  // Déjalo vacío hasta que Amazon te apruebe: los enlaces funcionan igual, sin comisión.
  amazonTag: '',
}

export const categories: Record<string, { name: string; intro: string }> = {
  escritorios: {
    name: 'Escritorios',
    intro: 'Elevables, fijos, de esquina y para espacios pequeños: qué mirar antes de comprar.',
  },
  sillas: {
    name: 'Sillas',
    intro: 'Los ajustes que de verdad cambian cómo terminas el día.',
  },
  monitores: {
    name: 'Monitores y brazos',
    intro: 'Altura de pantalla, brazos de monitor y compatibilidad VESA.',
  },
  montaje: {
    name: 'Montar tu puesto',
    intro: 'Postura, espacio y accesorios para trabajar sin dolores.',
  },
}
