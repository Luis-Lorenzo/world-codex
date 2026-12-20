/**
 * Entradas de la categoría: Personajes
 * Plantilla vacía lista para documentar héroes, PNJs, gobernantes o antagonistas.
 */
export const personajesEntries = [
  {
    slug: 'plantilla-de-personaje',
    category: 'personajes',
    title: 'Plantilla de Personaje',
    shortDescription: 'Estructura base para documentar figuras históricas, aliados, gobernantes o antagonistas.',
    banner: './banners/personajes.jpg',
    status: 'pending',
    metadata: {
      Categoría: 'Personaje',
      Estado: 'Plantilla',
    },
    sections: [
      { id: 'descripcion', title: 'Descripción', content: null },
      { id: 'biografia', title: 'Historia y biografía', content: null },
      { id: 'apariencia', title: 'Apariencia', content: null },
      { id: 'personalidad', title: 'Personalidad y motivaciones', content: null },
      { id: 'habilidades', title: 'Habilidades y capacidades', content: null },
      { id: 'relaciones', title: 'Relaciones y afiliaciones', content: null },
      { id: 'papel-en-la-historia', title: 'Papel en la historia actual', content: null },
    ],
    related: [],
  },
];
