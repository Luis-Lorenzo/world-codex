import { CATEGORIES } from './categories';
import { sistemaEntries } from './generated/sistema';
import { mundoEntries } from './generated/mundo';
import { clasesEntries } from './generated/clases';
import { razasEntries } from './generated/razas';

export { CATEGORIES };

export const ALL_ENTRIES = [
  ...sistemaEntries,
  ...mundoEntries,
  ...clasesEntries,
  ...razasEntries,
];

const STORAGE_PREFIX = 'world-codex-entry:';

function entryKey(categorySlug, entrySlug) {
  return `${STORAGE_PREFIX}${categorySlug}/${entrySlug}`;
}

export function getSavedEntryHtml(categorySlug, entrySlug) {
  try {
    return localStorage.getItem(entryKey(categorySlug, entrySlug));
  } catch {
    return null;
  }
}

export function hasSavedOverride(categorySlug, entrySlug) {
  return getSavedEntryHtml(categorySlug, entrySlug) !== null;
}

export function saveEntryHtml(categorySlug, entrySlug, html) {
  try {
    localStorage.setItem(entryKey(categorySlug, entrySlug), html);
    return true;
  } catch {
    return false;
  }
}

export function resetEntryHtml(categorySlug, entrySlug) {
  try {
    localStorage.removeItem(entryKey(categorySlug, entrySlug));
    return true;
  } catch {
    return false;
  }
}

export function exportCodexBackup() {
  const overrides = {};
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        overrides[k.slice(STORAGE_PREFIX.length)] = localStorage.getItem(k);
      }
    }
  } catch {
    // ignore storage errors
  }

  const payload = {
    exportedAt: new Date().toISOString(),
    overrides,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `world-codex-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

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
    const saved = getSavedEntryHtml(entry.category, entry.slug);
    const body = (saved ?? entry.contentHtml ?? '').toLowerCase();
    return (
      entry.title.toLowerCase().includes(normalized) ||
      (entry.shortDescription || '').toLowerCase().includes(normalized) ||
      body.includes(normalized)
    );
  });

  return { categories, entries };
}
