import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getEntriesByCategory } from '../data';
import '../styles/home.css';

const CHAPTER_META = {
  sistema: { roman: 'I', unit: 'tomos' },
  mundo: { roman: 'II', unit: 'registros' },
  clases: { roman: 'III', unit: 'disciplinas' },
  razas: { roman: 'IV', unit: 'linajes' },
};

export function HomePage() {
  return (
    <div className="home-fullbleed page-transition">
      <section className="codex-monoliths" aria-label="Secciones principales de World Codex">
        {CATEGORIES.map((category, index) => {
          const meta = CHAPTER_META[category.slug] || {
            roman: String(index + 1),
            kicker: 'Archivo',
            unit: 'entradas',
          };
          const count = getEntriesByCategory(category.slug).length;

          return (
            <Link
              key={category.slug}
              to={`/categoria/${category.slug}`}
              className={`monolith monolith--${index + 1}`}
              style={{
                '--m-color': category.color,
                '--m-glow': category.glow,
                '--m-tint': category.tint,
              }}
              aria-label={`Explorar ${category.title} — ${category.description}`}
            >
              <div className="monolith-frame-outer">
                <div className="monolith-canvas">
                  {/* Arte de portada */}
                  <div
                    className="monolith-art"
                    style={{ backgroundImage: `url(${category.banner})` }}
                    aria-hidden="true"
                  />

                  {/* Capas cinematográficas: tinte, viñeta inferior y resplandor lateral */}
                  <div className="monolith-atmosphere" aria-hidden="true" />
                  <div className="monolith-seam-glow" aria-hidden="true" />
                  <div className="monolith-sheen" aria-hidden="true" />

                  {/* Ornamento superior minimalista estilo libro de lujo */}
                  <div className="monolith-top-crest" aria-hidden="true">
                    <span className="monolith-roman">{meta.roman}</span>
                    <span className="monolith-count">
                      {count} {meta.unit}
                    </span>
                  </div>

                  {/* Bloque editorial inferior */}
                  <div className="monolith-body">
                    <h2 className="monolith-title">{category.title}</h2>

                    <div className="monolith-ornament" aria-hidden="true">
                      <span className="monolith-ornament-line" />
                      <span className="monolith-ornament-diamond" />
                      <span className="monolith-ornament-line" />
                    </div>

                    <p className="monolith-desc">{category.description}</p>

                    <span className="monolith-action" aria-hidden="true">
                      <span>Abrir códice</span>
                      <ArrowRight size={14} />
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
