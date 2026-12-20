import { CATEGORIES } from './categories';
import { loreEntries } from './entries/lore';
import { razasEntries } from './entries/razas';
import { clasesEntries } from './entries/clases';
import { geografiaEntries } from './entries/geografia';
import { religionesEntries } from './entries/religiones';
import { faccionesEntries } from './entries/facciones';
import { bestiarioEntries } from './entries/bestiario';
import { magiaEntries } from './entries/magia';
import { personajesEntries } from './entries/personajes';

export { CATEGORIES };

export const ALL_ENTRIES = [
  ...loreEntries,
  ...razasEntries,
  ...clasesEntries,
  ...geografiaEntries,
  ...religionesEntries,
  ...faccionesEntries,
  ...bestiarioEntries,
  ...magiaEntries,
  ...personajesEntries,
];

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((cat) => cat.slug === slug) || null;
}

export function getEntriesByCategory(categorySlug) {
  return ALL_ENTRIES.filter((entry) => entry.category === categorySlug);
}

export function getEntryBySlugs(categorySlug, entrySlug) {
  return (
    ALL_ENTRIES.find(
      (entry) => entry.category === categorySlug && entry.slug === entrySlug
    ) || null
  );
}

export function resolveRelatedEntries(relatedRefs = []) {
  return relatedRefs
    .map((ref) => {
      if (typeof ref === 'string') {
        const [categorySlug, entrySlug] = ref.split('/');
        return getEntryBySlugs(categorySlug, entrySlug);
      }
      if (ref && ref.category && ref.slug) {
        return getEntryBySlugs(ref.category, ref.slug);
      }
      return null;
    })
    .filter(Boolean);
}

/**
 * Buscador preparado para futuras ampliaciones de lore.
 * Busca coincidencias en títulos, descripciones y contenido de secciones.
 */
export function searchCodex(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { categories: [], entries: [] };
  }

  const categories = CATEGORIES.filter(
    (cat) =>
      cat.title.toLowerCase().includes(normalized) ||
      cat.description.toLowerCase().includes(normalized)
  );

  const entries = ALL_ENTRIES.filter((entry) => {
    const inHeader =
      entry.title.toLowerCase().includes(normalized) ||
      (entry.shortDescription || '').toLowerCase().includes(normalized);
    if (inHeader) return true;

    return (entry.sections || []).some((section) => {
      if (!section.content) return false;
      const text = Array.isArray(section.content)
        ? section.content.join(' ')
        : String(section.content);
      return (
        section.title.toLowerCase().includes(normalized) ||
        text.toLowerCase().includes(normalized)
      );
    });
  });

  return { categories, entries };
}
