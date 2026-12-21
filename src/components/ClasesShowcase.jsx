import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';
import { SubclassRune } from './SubclassRune';
import '../styles/clases.css';

const CLASS_ROMAN = {
  belicistas: 'I',
  picaros: 'II',
  conjurador: 'III',
  arcanistas: 'IV',
  monjes: 'V',
  strix: 'VI',
};

export function ClasesShowcase({ category, entries }) {
  const totalSubclasses = entries.reduce(
    (sum, e) => sum + (e.subclasses ? e.subclasses.length : 0),
    0
  );

  return (
    <div className="clases-stage page-transition">
      <div className="clases-topbar">
        <Breadcrumbs items={[{ label: category.title }]} />
        <div className="clases-topbar-meta" aria-hidden="true">
          <span>{entries.length} Disciplinas</span>
          <span className="clases-topbar-dot" />
          <span>{totalSubclasses} Subclases</span>
        </div>
      </div>

      <section className="clases-arena" aria-label="Clases jugables de Geneg">
        {entries.map((entry, idx) => {
          const roman = CLASS_ROMAN[entry.slug] || String(idx + 1);

          return (
            <Link
              key={entry.slug}
              to={`/categoria/${category.slug}/${entry.slug}`}
              className="class-pillar"
              style={{
                '--c-color': entry.color || category.color,
                '--c-glow': entry.glow || category.glow,
                '--c-tint': entry.tint || category.tint,
              }}
              aria-label={`Explorar clase ${entry.title}`}
            >
              <div className="class-pillar-shell">
                <div className="class-pillar-canvas">
                  <div
                    className="class-pillar-art"
                    style={{
                      backgroundImage: `url(${entry.banner || category.banner})`,
                    }}
                    aria-hidden="true"
                  />
                  <div className="class-pillar-vignette" aria-hidden="true" />
                  <div className="class-pillar-seam" aria-hidden="true" />
                  <div className="class-pillar-sheen" aria-hidden="true" />

                  <div className="class-pillar-top" aria-hidden="true">
                    <span className="class-pillar-roman">{roman}</span>
                  </div>

                  {entry.subclasses && entry.subclasses.length > 0 && (
                    <div className="class-pillar-subclasses" aria-hidden="true">
                      <span className="class-pillar-sub-heading">Subclases</span>
                      {entry.subclasses.map((sub) => (
                        <div
                          key={sub.name}
                          className="class-pillar-sub-pill"
                          style={{
                            '--sub-color': sub.color,
                            '--sub-glow': sub.glow,
                          }}
                        >
                          <span className="class-pillar-sub-rune">
                            <SubclassRune name={sub.name} size={22} />
                          </span>
                          <span className="class-pillar-sub-name">{sub.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="class-pillar-footer">
                    <h2 className="class-pillar-title">{entry.title}</h2>
                    <div className="class-pillar-ornament" aria-hidden="true">
                      <span className="class-pillar-ornament-line" />
                      <span className="class-pillar-ornament-diamond" />
                      <span className="class-pillar-ornament-line" />
                    </div>
                    {entry.shortDescription && (
                      <p className="class-pillar-desc">{entry.shortDescription}</p>
                    )}
                    <span className="class-pillar-cta" aria-hidden="true">
                      <span>Ver sendas</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
