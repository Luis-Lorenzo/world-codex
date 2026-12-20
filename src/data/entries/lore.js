/**
 * Entradas de la categoría: Lore del Mundo
 *
 * IMPORTANTE: No contiene lore inventado.
 * Sustituye `null` por texto (string) o listas (array de strings) cuando definas tu mundo.
 */
export const loreEntries = [
  {
    slug: 'cronologia-general',
    category: 'lore-del-mundo',
    title: 'Cronología General',
    shortDescription: 'Plantilla para registrar las eras, edades y grandes hitos históricos del mundo.',
    banner: './banners/lore-del-mundo.jpg',
    status: 'pending',
    metadata: {
      Tipo: 'Línea temporal',
      Estado: 'Pendiente',
    },
    sections: [
      { id: 'resumen', title: 'Resumen', content: null },
      { id: 'contexto-historico', title: 'Contexto histórico', content: null },
      { id: 'acontecimientos-clave', title: 'Acontecimientos clave', content: null },
      { id: 'consecuencias', title: 'Consecuencias en la era actual', content: null },
      { id: 'fuentes-y-registros', title: 'Fuentes y registros', content: null },
    ],
    related: [],
  },
  {
    slug: 'mitos-de-creacion',
    category: 'lore-del-mundo',
    title: 'Mitos de Creación',
    shortDescription: 'Plantilla reservada para el origen cosmogónico y las leyendas fundacionales.',
    banner: './banners/lore-del-mundo.jpg',
    status: 'pending',
    metadata: {
      Tipo: 'Cosmogonía',
      Estado: 'Pendiente',
    },
    sections: [
      { id: 'resumen', title: 'Resumen', content: null },
      { id: 'contexto-historico', title: 'Contexto histórico', content: null },
      { id: 'acontecimientos-clave', title: 'Acontecimientos clave', content: null },
      { id: 'consecuencias', title: 'Consecuencias en la era actual', content: null },
      { id: 'fuentes-y-registros', title: 'Fuentes y registros', content: null },
    ],
    related: [],
  },
];
