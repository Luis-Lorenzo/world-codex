import React, { useState } from 'react';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import { LoreText } from './LoreRichText';
import '../styles/timeline.css';

const ERAS = [
  {
    id: 'era-1',
    roman: 'I Era',
    title: 'Era Primordial',
    range: '0 – 8.500 aprox.',
    duration: '~8.500 años',
    start: 0,
    end: 8500,
    color: '#d49a5a',
    events: [
      { label: 'Nacimiento de los Primordiales' },
      { label: 'Guerra celestial' },
      { label: 'Genocidio de los Primordiales' },
      { label: 'Primeros pasos de la humanidad' },
    ],
  },
  {
    id: 'era-2',
    roman: 'II Era',
    title: 'Era de Revolución',
    range: '8.500 aprox. – 13.340',
    duration: '~4.840 años',
    start: 8500,
    end: 13340,
    color: '#de6b6b',
    events: [
      { label: 'Gobernación de los Celestiales sobre los humanos' },
      { label: 'Creación de religiones y mitos humanos' },
      { label: 'Guerra civil celestial' },
      { label: 'Creación de los Aspectos' },
      { label: 'Procreación de Celestiales con humanos' },
      { label: 'Guerra de la humanidad contra los Celestiales' },
      { label: 'Comienzo del exterminio celestial' },
      { label: 'Refundación de la religión humana' },
      { label: 'Primeros mutantes' },
    ],
  },
  {
    id: 'era-3',
    roman: 'III Era',
    title: 'Nuevo Génesis',
    range: '13.340 – Actualidad (15.901)',
    duration: '2.561 años',
    start: 13340,
    end: 15901,
    color: '#75b8e8',
    events: [
      { year: '13.300', label: 'Aparición de los Estelares' },
      { year: '13.477', label: 'Aparición SMA' },
      { year: '13.621', label: 'Fundación del crédito (moneda)' },
      { year: '15.400', label: 'Evento de las semibestias' },
      { year: '15.743', label: 'Masacre de Oasis' },
      { year: '15.901', label: 'Año actual', isNow: true },
    ],
  },
];

const TOTAL_YEARS = 15901;

export function TimelineView() {
  const [activeEraId, setActiveEraId] = useState('era-1');
  const activeEra = ERAS.find((e) => e.id === activeEraId) || ERAS[0];

  return (
    <div className="chronicle-root">
      {/* Prólogo editorial sobre Geneg */}
      <section className="chronicle-prologue">
        <div>
          <span className="chronicle-kicker">
            <Compass size={13} aria-hidden="true" />
            Cosmografía del Mundo
          </span>
          <h2 className="chronicle-heading">El Planeta Geneg</h2>
          <p className="chronicle-lead">
            <LoreText text="El mundo llamado Geneg es un planeta de unas cuatro veces el tamaño de la Tierra; debido a su escala y gravedad extrema existe la fuerza sobrehumana y fenómenos imposibles en mundos menores. Cuenta con todos los elementos periódicos y especies de la Tierra más varios nuevos, y se divide en múltiples continentes, cada uno con sus propias políticas, geografía y jerarquía entre humanos, Aspectos, Estelares, SMA y demás linajes." />
          </p>
        </div>

        <aside className="chronicle-metrics" aria-label="Datos clave de Geneg">
          <div className="chronicle-metric chronicle-metric--highlight">
            <span className="chronicle-metric-label">Año Actual</span>
            <span className="chronicle-metric-val">15.901</span>
          </div>
          <div className="chronicle-metric">
            <span className="chronicle-metric-label">Escala Planetaria</span>
            <span className="chronicle-metric-val">×4 Tierra</span>
          </div>
          <div className="chronicle-metric">
            <span className="chronicle-metric-label">Eras Registradas</span>
            <span className="chronicle-metric-val">III Eras</span>
          </div>
        </aside>
      </section>

      {/* Eje temporal horizontal interactivo */}
      <section className="chronicle-stage" aria-label="Eje temporal horizontal de Geneg">
        <div className="chronicle-stage-head">
          <h2 className="chronicle-stage-title">Cronología Horizontal</h2>
          <span className="chronicle-stage-hint">
            Selecciona una era en el eje inferior para desplegar su secuencia arriba
          </span>
        </div>

        {/* Secuencia de hitos con gemas y flechas ARRIBA del eje */}
        <div
          key={activeEra.id}
          className="chronicle-flow-panel"
          style={{ '--era-color': activeEra.color }}
          role="region"
          aria-live="polite"
          aria-label={`Acontecimientos de ${activeEra.title}`}
        >
          <div className="chronicle-flow-header">
            <span className="chronicle-era-pill">
              <Sparkles size={13} aria-hidden="true" />
              {activeEra.roman} · {activeEra.title}
            </span>
            <span className="chronicle-era-span">{activeEra.range}</span>
          </div>

          <div className="chronicle-flow-chain">
            {activeEra.events.map((ev, idx) => (
              <React.Fragment key={`${activeEra.id}-${ev.label}`}>
                <div
                  className={`chronicle-node ${ev.isNow ? 'chronicle-node--now' : ''}`}
                >
                  <span className="chronicle-node-gem" aria-hidden="true" />
                  <div className="chronicle-node-body">
                    {ev.year && <span className="chronicle-node-year">{ev.year}</span>}
                    <span className="chronicle-node-label">
                      <LoreText text={ev.label} />
                    </span>
                  </div>
                </div>
                {idx < activeEra.events.length - 1 && (
                  <span className="chronicle-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Barra proporcional de las 3 eras */}
        <div className="chronicle-axis-wrap">
          <div className="chronicle-rail" role="group" aria-label="Selector de eras">
            {ERAS.map((era) => {
              const pct = ((era.end - era.start) / TOTAL_YEARS) * 100;
              const isActive = activeEraId === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  className={`chronicle-seg ${isActive ? 'chronicle-seg--active' : ''}`}
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${era.color}, color-mix(in srgb, ${era.color} 70%, #ffffff 30%))`,
                    '--seg-color': era.color,
                  }}
                  onClick={() => setActiveEraId(era.id)}
                  aria-pressed={isActive}
                >
                  <span className="chronicle-seg-top">
                    {era.roman} · {era.title}
                  </span>
                  <span className="chronicle-seg-bottom">{era.range}</span>
                </button>
              );
            })}
          </div>

          <div className="chronicle-ruler" aria-hidden="true">
            <span>Año 0</span>
            <span>~8.500 · Revolución</span>
            <span>13.340 · Nuevo Génesis</span>
            <span className="chronicle-ruler-now">15.901 · Presente</span>
          </div>
        </div>
      </section>

      {/* Registro completo en 3 columnas */}
      <section className="chronicle-ledger" aria-label="Detalle de las tres eras">
        {ERAS.map((era) => {
          const isActive = activeEraId === era.id;
          return (
            <article
              key={era.id}
              className={`chronicle-era-col ${isActive ? 'chronicle-era-col--active' : ''}`}
              style={{ '--era-color': era.color }}
              onClick={() => setActiveEraId(era.id)}
            >
              <header className="chronicle-era-head">
                <div>
                  <span className="chronicle-era-roman">{era.roman}</span>
                  <h3 className="chronicle-era-name">{era.title}</h3>
                </div>
                <span className="chronicle-era-duration">{era.duration}</span>
              </header>

              <ul className="chronicle-list">
                {era.events.map((ev) => (
                  <li key={ev.label} className="chronicle-list-item">
                    {ev.year && <span className="chronicle-item-year">{ev.year}</span>}
                    <LoreText text={ev.label} />
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
    </div>
  );
}
