// Almacén local para el Buzón de Sugerencias

const STORAGE_KEY = 'world-codex-suggestions-v2';
const USER_KEY = 'world-codex-suggestion-author';
const VOTES_KEY = 'world-codex-suggestion-votes-v2';

export const SUGGESTION_TAGS = [
  {
    id: 'todas',
    label: 'Todas',
    color: '#E6C677',
    bgTint: 'rgba(230, 198, 119, 0.14)',
  },
  {
    id: 'idea',
    label: 'Idea',
    color: '#F3C969',
    solid: '#C9922E',
    bgTint: 'rgba(201, 146, 46, 0.16)',
  },
  {
    id: 'fix',
    label: 'Fix',
    color: '#F27979',
    solid: '#C43E4B',
    bgTint: 'rgba(196, 62, 75, 0.17)',
  },
  {
    id: 'aportacion',
    label: 'Aportación',
    color: '#6EE7B7',
    solid: '#2E9E7A',
    bgTint: 'rgba(46, 158, 122, 0.16)',
  },
];

export function loadSuggestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSuggestions(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota issues
  }
}

export function loadVotes() {
  try {
    const raw = localStorage.getItem(VOTES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveVotes(votes) {
  try {
    localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
  } catch {
    // ignore
  }
}

export function loadSavedAuthor() {
  try {
    return localStorage.getItem(USER_KEY) || '';
  } catch {
    return '';
  }
}

export function saveAuthor(name) {
  try {
    localStorage.setItem(USER_KEY, name);
  } catch {
    // ignore
  }
}

export function formatRelativeTime(ts) {
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'ahora mismo';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `hace ${diffHr} h`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `hace ${diffDays} d`;
  return new Date(ts).toLocaleDateString('es-ES');
}
