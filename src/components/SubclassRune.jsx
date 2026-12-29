import React from 'react';

/**
 * Símbolos poligonales / rúnicos únicos para cada una de las 18 subclases.
 * Trazos geométricos simétricos pensados para el estilo RPG oscuro de World Codex.
 */
const RUNES = {
  // Belicistas
  guerrero: (
    <>
      <polygon points="16,3 29,16 16,29 3,16" strokeWidth="1.4" opacity="0.55" />
      <line x1="16" y1="7" x2="16" y2="25" strokeWidth="2" />
      <line x1="11" y1="19" x2="21" y2="19" strokeWidth="1.8" />
      <polygon points="16,6 19,12 16,15 13,12" strokeWidth="1.3" fill="currentColor" fillOpacity="0.22" />
    </>
  ),
  paladin: (
    <>
      <polygon points="16,3 27,8 25,20 16,29 7,20 5,8" strokeWidth="1.7" />
      <line x1="16" y1="8" x2="16" y2="23" strokeWidth="1.8" />
      <line x1="10" y1="14" x2="22" y2="14" strokeWidth="1.8" />
      <polygon points="16,11 19,14 16,17 13,14" strokeWidth="1.2" fill="currentColor" fillOpacity="0.28" />
    </>
  ),
  barbaro: (
    <>
      <line x1="16" y1="3" x2="16" y2="29" strokeWidth="2" />
      <polygon points="16,9 26,4 28,12 24,18 16,15" strokeWidth="1.5" fill="currentColor" fillOpacity="0.18" />
      <polygon points="16,9 6,4 4,12 8,18 16,15" strokeWidth="1.5" fill="currentColor" fillOpacity="0.18" />
      <line x1="13" y1="24" x2="19" y2="24" strokeWidth="1.6" />
    </>
  ),

  // Pícaros
  asesino: (
    <>
      <polygon points="16,2 22,13 16,30 10,13" strokeWidth="1.7" fill="currentColor" fillOpacity="0.16" />
      <line x1="8" y1="24" x2="24" y2="8" strokeWidth="1.4" opacity="0.7" />
      <line x1="12" y1="13" x2="20" y2="13" strokeWidth="1.6" />
    </>
  ),
  bandido: (
    <>
      <polygon points="4,16 16,5 28,16 16,27" strokeWidth="1.6" />
      <line x1="7" y1="10" x2="25" y2="22" strokeWidth="1.6" />
      <polygon points="16,11 21,16 16,21 11,16" strokeWidth="1.3" fill="currentColor" fillOpacity="0.24" />
    </>
  ),
  explorador: (
    <>
      <polygon points="16,3 22,14 29,16 22,18 16,29 10,18 3,16 10,14" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" />
      <polygon points="16,12 20,16 16,20 12,16" strokeWidth="1.4" />
      <line x1="16" y1="3" x2="16" y2="11" strokeWidth="1.8" />
    </>
  ),

  // Conjurador
  elementalista: (
    <>
      <polygon points="16,3 29,16 16,29 3,16" strokeWidth="1.5" />
      <polygon points="16,9 23,16 16,23 9,16" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" />
      <line x1="16" y1="3" x2="16" y2="29" strokeWidth="1.1" opacity="0.55" />
      <line x1="3" y1="16" x2="29" y2="16" strokeWidth="1.1" opacity="0.55" />
    </>
  ),
  pactado: (
    <>
      <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" strokeWidth="1.6" />
      <polygon points="16,7 24,21 8,21" strokeWidth="1.4" opacity="0.8" />
      <polygon points="16,14 19,17 16,20 13,17" strokeWidth="1.3" fill="currentColor" fillOpacity="0.32" />
    </>
  ),
  mixer: (
    <>
      <polygon points="16,4 28,25 4,25" strokeWidth="1.6" />
      <polygon points="16,28 28,7 4,7" strokeWidth="1.3" opacity="0.72" />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </>
  ),

  // Arcanistas
  sabio: (
    <>
      <polygon points="11,8 19,16 11,24 3,16" strokeWidth="1.6" fill="currentColor" fillOpacity="0.14" />
      <polygon points="21,8 29,16 21,24 13,16" strokeWidth="1.6" fill="currentColor" fillOpacity="0.14" />
      <line x1="16" y1="5" x2="16" y2="27" strokeWidth="1.2" opacity="0.65" />
    </>
  ),
  'magos superiores': (
    <>
      <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" strokeWidth="1.5" strokeDasharray="5 2.5" />
      <polygon points="16,9 21,16 16,23 11,16" strokeWidth="1.5" fill="currentColor" fillOpacity="0.18" />
      <line x1="16" y1="3" x2="16" y2="8" strokeWidth="1.6" />
      <line x1="16" y1="24" x2="16" y2="29" strokeWidth="1.6" />
    </>
  ),
  magus: (
    <>
      <polygon points="16,3 28,24 4,24" strokeWidth="1.5" opacity="0.65" />
      <line x1="16" y1="6" x2="16" y2="28" strokeWidth="2" />
      <line x1="10" y1="20" x2="22" y2="20" strokeWidth="1.6" />
      <polygon points="16,10 21,16 16,22 11,16" strokeWidth="1.3" fill="currentColor" fillOpacity="0.2" />
    </>
  ),

  // Monjes
  'asceta vacio': (
    <>
      <polygon points="11,4 21,4 28,11 28,21 21,28 11,28 4,21 4,11" strokeWidth="1.5" opacity="0.8" />
      <line x1="4" y1="16" x2="28" y2="16" strokeWidth="1.2" opacity="0.55" />
      <line x1="16" y1="4" x2="16" y2="28" strokeWidth="1.2" opacity="0.55" />
      <polygon points="16,13 19,16 16,19 13,16" strokeWidth="1.4" fill="currentColor" fillOpacity="0.25" />
    </>
  ),
  kineasta: (
    <>
      <polyline points="6,11 16,4 26,11" strokeWidth="1.8" fill="none" />
      <polyline points="6,18 16,11 26,18" strokeWidth="1.8" fill="none" />
      <polyline points="6,25 16,18 26,25" strokeWidth="1.6" fill="none" opacity="0.7" />
      <line x1="16" y1="11" x2="16" y2="28" strokeWidth="1.4" />
    </>
  ),
  kensei: (
    <>
      <polygon points="11,4 21,4 28,11 28,21 21,28 11,28 4,21 4,11" strokeWidth="1.3" opacity="0.5" />
      <line x1="6" y1="26" x2="26" y2="6" strokeWidth="2.1" />
      <line x1="11" y1="17" x2="15" y2="21" strokeWidth="1.8" />
    </>
  ),

  // Strix
  espiritista: (
    <>
      <polygon points="16,3 23,14 16,23 9,14" strokeWidth="1.6" fill="currentColor" fillOpacity="0.2" />
      <polyline points="5,24 16,29 27,24" strokeWidth="1.5" fill="none" />
      <line x1="16" y1="9" x2="16" y2="19" strokeWidth="1.3" />
    </>
  ),
  chaman: (
    <>
      <line x1="16" y1="4" x2="16" y2="28" strokeWidth="1.9" />
      <polygon points="16,7 22,12 16,17 10,12" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" />
      <polyline points="4,13 10,18 4,22" strokeWidth="1.4" fill="none" />
      <polyline points="28,13 22,18 28,22" strokeWidth="1.4" fill="none" />
    </>
  ),
  cognitivista: (
    <>
      <polygon points="16,28 28,7 4,7" strokeWidth="1.5" opacity="0.72" />
      <polygon points="6,16 16,10 26,16 16,22" strokeWidth="1.6" fill="currentColor" fillOpacity="0.16" />
      <polygon points="16,13.5 18.5,16 16,18.5 13.5,16" strokeWidth="1.3" fill="currentColor" />
    </>
  ),
};

const DEFAULT_RUNE = (
  <>
    <polygon points="16,3 29,16 16,29 3,16" strokeWidth="1.6" />
    <polygon points="16,10 22,16 16,22 10,16" strokeWidth="1.4" fill="currentColor" fillOpacity="0.22" />
  </>
);

function normalizeKey(name = '') {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function SubclassRune({ name, size = 30 }) {
  const key = normalizeKey(name);
  const paths = RUNES[key] || DEFAULT_RUNE;

  return (
    <span className="subclass-rune-wrap" aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="subclass-rune-svg"
      >
        {paths}
      </svg>
    </span>
  );
}
