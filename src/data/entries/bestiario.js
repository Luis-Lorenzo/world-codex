/**
 * Entradas de la categoría: Bestiario
 * Plantilla vacía lista para documentar criaturas, monstruos y entidades.
 */
export const bestiarioEntries = [
  {
    slug: 'plantilla-de-criatura',
    category: 'bestiario',
    title: 'Plantilla de Criatura',
    shortDescription: 'Estructura base para registrar bestias, monstruos, seres mágicos o amenazas.',
    banner: './banners/bestiario.jpg',
    status: 'pending',
    metadata: {
      Categoría: 'Criatura',
      Estado: 'Plantilla',
    },
    sections: [
      { id: 'descripcion', title: 'Descripción', content: null },
      { id: 'apariencia-y-anatomia', title: 'Apariencia y anatomía', content: null },
      { id: 'habitat', title: 'Hábitat y distribución', content: null },
      { id: 'comportamiento', title: 'Comportamiento y ecología', content: null },
      { id: 'habilidades-y-amenaza', title: 'Habilidades y nivel de amenaza', content: null },
      { id: 'origen-y-leyendas', title: 'Origen y leyendas', content: null },
      { id: 'debilidades-y-obtencion', title: 'Debilidades y aprovechamiento', content: null },
    ],
    related: [],
  },
];
