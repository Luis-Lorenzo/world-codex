/**
 * Entradas de la categoría: Razas
 *
 * Plantillas estructurales sin lore inventado.
 * Añade nuevas razas duplicando cualquiera de estos objetos.
 */
const createRaceTemplate = (slug, title, shortDescription) => ({
  slug,
  category: 'razas',
  title,
  shortDescription,
  banner: './banners/razas.jpg',
  status: 'pending',
  metadata: {
    Categoría: 'Raza',
    Estado: 'Pendiente',
  },
  sections: [
    { id: 'descripcion', title: 'Descripción', content: null },
    { id: 'historia-y-origen', title: 'Historia y origen', content: null },
    { id: 'cultura', title: 'Cultura', content: null },
    { id: 'sociedad', title: 'Sociedad', content: null },
    { id: 'caracteristicas-fisicas', title: 'Características físicas', content: null },
    { id: 'organizacion-politica', title: 'Organización política', content: null },
    { id: 'subrazas', title: 'Subrazas', content: null },
    { id: 'relaciones', title: 'Relaciones con otras razas', content: null },
    { id: 'personajes-relacionados', title: 'Personajes relacionados', content: null },
  ],
  related: [],
});

export const razasEntries = [
  createRaceTemplate('elfos', 'Elfos', 'Plantilla de documentación para la raza élfica. Contenido pendiente.'),
  createRaceTemplate('humanos', 'Humanos', 'Plantilla de documentación para la raza humana. Contenido pendiente.'),
  createRaceTemplate('enanos', 'Enanos', 'Plantilla de documentación para la raza enana. Contenido pendiente.'),
  createRaceTemplate('otras-razas', 'Otras razas', 'Espacio reservado para añadir otros pueblos, especies y linajes del universo.'),
];
