import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getEntriesByCategory } from '../data';
import { SubclassRune } from './SubclassRune';
import { LoreRichHtml } from './LoreRichText';
import '../styles/clases.css';

const CLASS_SPECS = {
  belicistas: {
    archetype: 'Combatiente Marcial',
    affinity: 'Mono-elemental (+ racial)',
    role: 'Vanguardia · Armas y armaduras',
  },
  picaros: {
    archetype: 'Especialista de Sombra',
    affinity: 'Eje básico u Oscuridad',
    role: 'Sigilo · Precisión · Ataque furtivo',
  },
  conjurador: {
    archetype: 'Canalizador Elemental',
    affinity: 'Cuadrante de Luz u Oscuridad',
    role: 'Poder mágico bruto · Afinidad innata',
  },
  arcanistas: {
    archetype: 'Erudito Exotérico',
    affinity: 'Estudio de la Rueda Superior',
    role: 'Grimorio · Catalizador · Versatilidad',
  },
  monjes: {
    archetype: 'Maestro de Ki',
    affinity: '2 elementos adyacentes (sin Luz/Oscuridad)',
    role: 'Kempo · Manifestación física e imbuición',
  },
  strix: {
    archetype: 'Ritualista Natural',
    affinity: 'Creación (Agua/Tierra) + Eje Superior',
    role: 'Catalizadores naturales · Tónicos · Persistencia',
  },
};

const ROMAN = ['I', 'II', 'III'];

export function ClassDetailView({ entry, contentHtml }) {
  const subclasses = entry.subclasses || [];
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'focused'
  const [selectedIdx, setSelectedIdx] = useState(0);

  const specs = CLASS_SPECS[entry.slug];
  const allClasses = getEntriesByCategory('clases');

  const cleanedHtml = (contentHtml || '').replace(/<p>\s*<img[^>]*>\s*<\/p>/gi, '');

  const visibleSubclasses =
    viewMode === 'focused' && subclasses[selectedIdx]
      ? [{ sub: subclasses[selectedIdx], idx: selectedIdx }]
      : subclasses.map((sub, idx) => ({ sub, idx }));

  const handleSelectPath = (idx) => {
    setSelectedIdx(idx);
    const el = document.getElementById('class-subclasses-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="class-dossier">
      {/* Cabecera editorial: Lore + Specs + Retrato en pedestal */}
      <article className="class-dossier-hero">
        <div className="class-dossier-left">
          {specs && (
            <div className="class-specs-strip">
              <div className="class-spec-box">
                <div className="class-spec-label">Arquetipo</div>
                <div className="class-spec-value">{specs.archetype}</div>
              </div>
              <div className="class-spec-box">
                <div className="class-spec-label">Afinidad Mágica</div>
                <div className="class-spec-value">{specs.affinity}</div>
              </div>
              <div className="class-spec-box">
                <div className="class-spec-label">Especialidad</div>
                <div className="class-spec-value">{specs.role}</div>
              </div>
            </div>
          )}

          <div className="codex-prose">
            {cleanedHtml.trim() && cleanedHtml.trim() !== '<p></p>' ? (
              <LoreRichHtml
                html={cleanedHtml}
                className=""
                currentSlug={entry.slug}
              />
            ) : (
              <div className="pending-placeholder">
                <span>Esta clase está vacía. Pulsa «Editar» para añadir contenido.</span>
              </div>
            )}
          </div>

          {subclasses.length > 0 && (
            <div className="class-quick-paths">
              <span className="class-quick-label">Sendas:</span>
              {subclasses.map((sub, idx) => (
                <button
                  key={sub.name}
                  type="button"
                  className={`class-path-chip ${
                    selectedIdx === idx ? 'class-path-chip--active' : ''
                  }`}
                  style={{ '--sub-color': sub.color, '--sub-glow': sub.glow }}
                  onClick={() => handleSelectPath(idx)}
                >
                  <span>{sub.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {(entry.image || entry.banner) && (
          <figure className="class-portrait-pedestal">
            <div className="class-portrait-inner">
              <img
                src={entry.image || entry.banner}
                alt={entry.title}
                className="class-portrait-img"
              />
              <figcaption className="class-portrait-caption">
                {specs ? specs.archetype : entry.title}
              </figcaption>
            </div>
          </figure>
        )}
      </article>

      {/* Sección interactiva de Subclases */}
      {subclasses.length > 0 && (
        <section id="class-subclasses-section" aria-label="Subclases">
          <div className="class-subclasses-header">
            <div>
              <h2 className="section-heading category-subgroup-title" style={{ margin: 0 }}>
                Sendas y Subclases
              </h2>
              <span className="section-count">
                Elige una especialización para compararla o leerla en detalle
              </span>
            </div>

            <div className="class-view-toggle" role="group" aria-label="Modo de vista de subclases">
              <button
                type="button"
                className={`class-view-btn ${viewMode === 'grid' ? 'class-view-btn--active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Comparar (3)
              </button>
              <button
                type="button"
                className={`class-view-btn ${viewMode === 'focused' ? 'class-view-btn--active' : ''}`}
                onClick={() => setViewMode('focused')}
              >
                Enfoque
              </button>
            </div>
          </div>

          {viewMode === 'focused' && (
            <div className="class-quick-paths" style={{ borderTop: 'none', paddingTop: 0, marginBottom: '1rem' }}>
              {subclasses.map((sub, idx) => (
                <button
                  key={sub.name}
                  type="button"
                  className={`class-path-chip ${selectedIdx === idx ? 'class-path-chip--active' : ''}`}
                  style={{ '--sub-color': sub.color, '--sub-glow': sub.glow }}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <span>
                    {ROMAN[idx] || idx + 1} · {sub.name}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div
            className={`class-paths-grid ${
              viewMode === 'focused' ? 'class-paths-grid--focused' : ''
            }`}
          >
            {visibleSubclasses.map(({ sub, idx }) => (
              <article
                key={sub.name}
                className={`class-path-card ${
                  selectedIdx === idx ? 'class-path-card--selected' : ''
                }`}
                style={{ '--sub-color': sub.color, '--sub-glow': sub.glow }}
                onClick={() => setSelectedIdx(idx)}
              >
                <header className="class-path-top">
                  <div className="class-path-medallion">
                    <SubclassRune name={sub.name} size={32} />
                  </div>
                  <div>
                    <span className="class-path-num">Senda {ROMAN[idx] || idx + 1}</span>
                    <h3 className="class-path-title">{sub.name}</h3>
                  </div>
                </header>

                <div className="class-path-ornament" aria-hidden="true">
                  <span className="class-path-ornament-diamond" />
                  <span className="class-path-ornament-line" />
                </div>

                <LoreRichHtml
                  html={sub.html}
                  className="codex-prose class-path-body"
                  currentSlug={entry.slug}
                />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Selector rápido entre las 6 clases */}
      <nav className="class-switcher" aria-label="Cambiar de clase">
        <span className="class-switcher-title">Explorar otras clases</span>
        <div className="class-switcher-row">
          {allClasses.map((cls) => (
            <Link
              key={cls.slug}
              to={`/categoria/clases/${cls.slug}`}
              className={`class-switcher-pill ${
                cls.slug === entry.slug ? 'class-switcher-pill--active' : ''
              }`}
              style={{ '--sw-color': cls.color, '--sw-glow': cls.glow }}
            >
              <span className="class-switcher-dot" aria-hidden="true" />
              <span>{cls.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
