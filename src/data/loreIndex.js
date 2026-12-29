import { razasEntries } from './generated/razas.js';
import { clasesEntries } from './generated/clases.js';
import { mundoEntries } from './generated/mundo.js';
import { sistemaEntries } from './generated/sistema.js';

/**
 * Índice de términos canónicos (Razas, Clases y Subclases) para auto-enlazar
 * menciones dentro de las entradas de Mundo con mini-banner flotante al hacer hover.
 */

const RAZA_ALIASES = {
  humanos: ['humanos', 'humanas', 'humano', 'humana', 'humanidad'],
  estelares: ['estelares', 'estelar nocturno', 'estelar diurno', 'estelar'],
  aspectos: ['aspectos', 'aspecto'],
  'semi-bestias': ['semi-bestias', 'semibestias', 'semi-bestia', 'semibestia'],
  'sangre-divina': [
    'sangre divina',
    'semi-celestiales',
    'semi–celestiales',
    'semicelestiales',
    'semi-celestial',
    'semi–celestial',
    'semicelestial',
  ],
  sma: ['s.m.a', 'sma'],
  remanentes: ['remanentes', 'remanente'],
  titanes: ['titanes', 'titán', 'titan'],
  vigias: ['vigías', 'vigias', 'vigía', 'vigia'],
  espectro: ['espectros', 'espectro'],
  parasitos: ['parásitos urbanos', 'parásitos', 'parasitos', 'parásito', 'parasito'],
};

const MUNDO_ALIASES = {
  'historia-y-cronologia': ['masacre de oasis', 'geneg'],
  northlands: ['northlands'],
  'reinos-de-skylands': ['reinos de skylands', 'skylands'],
  'imperio-sma': [
    'imperio sma',
    'continente sma',
    'sma–corp–empire',
    'sma-corp-empire',
    'sma – corp – empire',
  ],
  primordia: ['primordia', 'midlands'],
  'ciudades-unidas-de-conectia-cuc': [
    'ciudades unidas de conectia (cuc)',
    'ciudades unidas de conectia',
    'conectia',
    'cuc',
  ],
  'tribus-del-vortice': ['tribus del vórtice', 'tribus del vortice', 'vórtice', 'vortice'],
  'union-confederada-de-maresmia': [
    'unión confederada de maresmia',
    'union confederada de maresmia',
    'maresmia',
    'sealands',
  ],
  westlands: ['westlands'],
  eastlands: ['eastlands'],
  economia: ['créditos', 'creditos', 'crédito', 'credito'],
  dioses: ['33 dioses', 'el ranking', 'ranking', 'dioses'],
};

const SISTEMA_ALIASES = {
  'sistema-de-magia': [
    'sistema de magia',
    'magia elemental',
    'magia exotérica',
    'magia exoterica',
    'magias exotéricas',
    'magias exotericas',
    'magia temporal',
    'magias complejas',
    'magias superiores',
    'eje elemental',
    'eje arcano',
    'eje superior',
    'ejes superiores',
    'eje exotérico',
    'eje exoterico',
    'rueda superior',
    'cuerpo vacío',
    'cuerpo vacio',
    'cuerpos vacíos',
    'cuerpos vacios',
  ],
  'motor-de-combate-y-levas': [
    'acciones de respuesta',
    'acción de respuesta',
    'tiradas enfrentadas',
    'sistema de levas',
  ],
};

const CLASE_ALIASES = {
  belicistas: ['belicistas', 'belicista'],
  picaros: ['pícaros', 'picaros', 'pícaro', 'picaro'],
  conjurador: ['conjuradores', 'conjurador'],
  arcanistas: ['arcanistas', 'arcanista'],
  monjes: ['monjes', 'monje'],
  strix: ['strix'],
};

const SUBCLASE_PLURALS = {
  Guerrero: ['guerreros', 'guerrero'],
  Paladín: ['paladines', 'paladín', 'paladin'],
  Bárbaro: ['bárbaros', 'barbaros', 'bárbaro', 'barbaro'],
  Asesino: ['asesinos', 'asesino'],
  Bandido: ['bandidos', 'bandido'],
  Explorador: ['exploradores', 'explorador'],
  Elementalista: ['elementalistas', 'elementalista'],
  Pactado: ['pactados', 'pactado'],
  Mixer: ['mixers', 'mixer'],
  Sabio: ['sabios', 'sabio'],
  'Magos Superiores': ['magos superiores', 'mago superior'],
  Magus: ['magus'],
  'Asceta Vacío': ['ascetas vacíos', 'asceta vacío', 'asceta vacio'],
  Kineasta: ['kineastas', 'kineasta'],
  Kensei: ['kenseis', 'kensei'],
  Espiritista: ['espiritistas', 'espiritista'],
  Chamán: ['chamanes', 'chamán', 'chaman'],
  Cognitivista: ['cognitivistas', 'cognitivista'],
};

function normalizeTerm(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildLoreIndex() {
  const entitiesById = new Map();
  const aliasToId = new Map();
  const rawTerms = [];

  const registerAlias = (alias, id) => {
    const key = normalizeTerm(alias);
    if (!aliasToId.has(key)) {
      aliasToId.set(key, id);
      rawTerms.push(alias);
    }
  };

  for (const m of mundoEntries) {
    const aliases = MUNDO_ALIASES[m.slug];
    if (!aliases) continue;
    const id = `mundo:${m.slug}`;
    const kindLabel =
      m.slug === 'economia'
        ? 'Economía · Mundo'
        : m.slug === 'dioses'
          ? 'Divinidad · Mundo'
          : m.slug === 'historia-y-cronologia'
            ? 'Cronología · Mundo'
            : 'Región · Mundo';
    entitiesById.set(id, {
      id,
      slug: m.slug,
      kind: kindLabel,
      title: m.title,
      shortDescription: m.shortDescription,
      image: m.banner || m.image,
      to: `/categoria/mundo/${m.slug}`,
      color: m.color || '#2E9E7A',
      glow: m.glow || '#6EE7B7',
      badge: m.status === 'pending' ? 'En preparación' : undefined,
    });
    aliases.forEach((a) => registerAlias(a, id));
  }

  for (const s of sistemaEntries) {
    const aliases = SISTEMA_ALIASES[s.slug];
    if (!aliases) continue;
    const id = `sistema:${s.slug}`;
    entitiesById.set(id, {
      id,
      slug: s.slug,
      kind: 'Reglas · Sistema',
      title: s.title,
      shortDescription: s.shortDescription,
      image: s.banner || s.image,
      to: `/categoria/sistema/${s.slug}`,
      color: '#3189C8',
      glow: '#75C8FF',
    });
    aliases.forEach((a) => registerAlias(a, id));
  }

  for (const r of razasEntries) {
    const id = `raza:${r.slug}`;
    entitiesById.set(id, {
      id,
      slug: r.slug,
      kind: 'Raza',
      title: r.title,
      shortDescription: r.shortDescription,
      image: r.banner || r.image,
      to: `/categoria/razas/${r.slug}`,
      color: r.nonPlayable ? '#7C5DA8' : r.color || '#C28F3A',
      glow: r.nonPlayable ? '#C4A8F0' : r.glow || '#F5CE78',
      badge: r.nonPlayable ? 'No jugable' : r.ribbon || undefined,
    });

    const aliases = RAZA_ALIASES[r.slug] || [r.title];
    aliases.forEach((a) => registerAlias(a, id));
  }

  for (const c of clasesEntries) {
    const id = `clase:${c.slug}`;
    entitiesById.set(id, {
      id,
      slug: c.slug,
      kind: 'Clase',
      title: c.title,
      shortDescription: c.shortDescription,
      image: c.banner || c.image,
      to: `/categoria/clases/${c.slug}`,
      color: c.color || '#8B64C4',
      glow: c.glow || '#C4A8F0',
    });

    const aliases = CLASE_ALIASES[c.slug] || [c.title];
    aliases.forEach((a) => registerAlias(a, id));

    for (const sub of c.subclasses || []) {
      const subId = `subclase:${c.slug}:${normalizeTerm(sub.name)}`;
      entitiesById.set(subId, {
        id: subId,
        slug: c.slug,
        kind: `Subclase · ${c.title}`,
        title: sub.name,
        shortDescription: `Especialización de la clase ${c.title}. Pulsa para ver sus rasgos y habilidades.`,
        image: c.banner || c.image,
        to: `/categoria/clases/${c.slug}`,
        color: sub.color || c.color,
        glow: sub.glow || c.glow,
      });

      const subAliases = SUBCLASE_PLURALS[sub.name] || [sub.name];
      subAliases.forEach((a) => registerAlias(a, subId));
    }
  }

  // Ordenar por longitud descendente para priorizar frases compuestas (p. ej. "SMA–Corp–Empire" antes que "SMA")
  const uniqueNormalized = Array.from(
    new Set(rawTerms.map((t) => normalizeTerm(t)))
  ).sort((a, b) => b.length - a.length);

  // Regex sobre texto normalizado (sin tildes) respetando límites de palabra Unicode-safe
  const pattern = new RegExp(
    `(?<![a-z0-9])(${uniqueNormalized.map(escapeRegex).join('|')})(?![a-z0-9])`,
    'gi'
  );

  return { entitiesById, aliasToId, pattern };
}

export const LORE_INDEX = buildLoreIndex();

/**
 * Encuentra coincidencias sobre un texto original manteniendo sus tildes intactas.
 * Devuelve segmentos [{ type: 'text', value } | { type: 'ref', value, entity }].
 */
export function segmentLoreText(text, excludeSlug = null) {
  if (!text || typeof text !== 'string') return [{ type: 'text', value: text || '' }];

  // Mapa índice-por-índice entre texto original y versión sin tildes
  // (Cada carácter con diacrítico en español se descompone en base + combining marks)
  let normStr = '';
  const normToOrig = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const base = ch
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    for (let j = 0; j < base.length; j++) {
      normStr += base[j];
      normToOrig.push(i);
    }
  }

  const { pattern, aliasToId, entitiesById } = LORE_INDEX;
  pattern.lastIndex = 0;

  const segments = [];
  let lastOrigEnd = 0;
  let match;

  while ((match = pattern.exec(normStr)) !== null) {
    const normStart = match.index;
    const normEnd = normStart + match[0].length;
    const origStart = normToOrig[normStart];
    const origEnd = (normToOrig[normEnd - 1] ?? text.length - 1) + 1;

    if (origStart < lastOrigEnd) continue;

    const entityId = aliasToId.get(match[0].toLowerCase());
    const entity = entityId ? entitiesById.get(entityId) : null;
    if (!entity) continue;
    if (excludeSlug && entity.slug === excludeSlug) continue;

    const originalSlice = text.slice(origStart, origEnd);
    const trailing = text.slice(origEnd, origEnd + 16).toLowerCase();
    // Evitar falsos positivos con el sustantivo común "aspecto" / etiqueta "Aspecto:" / "aspectos de..."
    if (originalSlice === 'aspecto') continue;
    if (originalSlice === 'Aspecto' && /^\s*[:.]/.test(trailing)) continue;
    if (originalSlice === 'aspectos' && /^\s+(de|distintos|generales|clave|básicos|basicos)\b/.test(trailing)) continue;

    if (origStart > lastOrigEnd) {
      segments.push({ type: 'text', value: text.slice(lastOrigEnd, origStart) });
    }
    segments.push({
      type: 'ref',
      value: originalSlice,
      entity,
    });
    lastOrigEnd = origEnd;
  }

  if (lastOrigEnd < text.length) {
    segments.push({ type: 'text', value: text.slice(lastOrigEnd) });
  }

  return segments.length > 0 ? segments : [{ type: 'text', value: text }];
}
