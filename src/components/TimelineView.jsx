import React, { useState } from 'react';
import { Clock, Sparkles, Compass, ArrowRight } from 'lucide-react';
import '../styles/timeline.css';

const ERAS = [
  {
    id: 'era-1',
    num: '1.ª Era',
    title: 'Era Primordial',
    range: '0 – 8.500 aprox.',
    start: 0,
    end: 8500,
    color: '#c48f5a',
    events: [
      { label: 'Nacimiento de los Primordiales' },
      { label: 'Guerra celestial' },
      { label: 'Genocidio de los Primordiales' },
      { label: 'Primeros pasos de la humanidad' },
    ],
  },
  {
    id: 'era-2',
    num: '2.ª Era',
    title: 'Era de Revolución',
    range: '8.500 aprox. – 13.340',
    start: 8500,
    end: 13340,
    color: '#d46a6a',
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
    num: '3.ª Era',
    title: 'Nuevo Génesis',
    range: '13.340 – Actualidad (15.901)',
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
    <div className="timeline-root">
      {/* Introducción de Geneg */}
      <section className="timeline-intro">
        <div className="timeline-intro-head">
          <h2 className="timeline-intro-title">
            <Compass size={18} style={{ verticalAlign: '-3px', marginRight: '0.45rem' }} aria-hidden="true" />
            El Mundo de Geneg
          </h2>
          <span className="timeline-current-year">
            <Clock size={14} aria-hidden="true" />
            Año actual: 15.901
          </span>
        </div>
        <p className="timeline-intro-text">
          El mundo llamado <strong>Geneg</strong> es un planeta de unas <strong>4 veces el tamaño de la Tierra</strong>;
          debido a ello es por lo que existe la fuerza sobrehumana y fenómenos que superan la escala mortal común.
          Cuenta con todos los elementos periódicos y especies de la Tierra más varios nuevos, y se divide en varios
          continentes, cada uno con sus propias políticas, geografía y jerarquía racial.
        </p>
      </section>

      {/* Eje temporal horizontal interactivo */}
      <section className="timeline-axis-card" aria-label="Eje temporal horizontal de las Eras">
        <div className="timeline-axis-header">
          <h2 className="timeline-axis-title">Cronología Horizontal de las Eras</h2>
          <span className="timeline-axis-sub">
            Pulsa en cualquier tramo del eje para desplegar arriba su secuencia de eventos
          </span>
        </div>

        {/* Secuencia de eventos desplegada ARRIBA del eje con puntos y flechas */}
        <div
          key={activeEra.id}
          className="timeline-expanded-events"
          style={{ '--era-color': activeEra.color }}
          role="region"
          aria-live="polite"
          aria-label={`Eventos de ${activeEra.title}`}
        >
          <div className="timeline-expanded-head">
            <span className="timeline-era-badge">
              <Sparkles size={12} aria-hidden="true" />
              {activeEra.num} · {activeEra.title}
            </span>
            <span className="timeline-era-range">{activeEra.range}</span>
          </div>

          <div className="timeline-flow">
            {activeEra.events.map((ev, idx) => (
              <React.Fragment key={`${activeEra.id}-${ev.label}`}>
                <div
                  className={`timeline-flow-node ${ev.isNow ? 'timeline-flow-node--now' : ''}`}
                >
                  <span className="timeline-flow-dot" aria-hidden="true" />
                  <div className="timeline-flow-content">
                    {ev.year && <span className="timeline-flow-year">{ev.year}</span>}
                    <span className="timeline-flow-text">{ev.label}</span>
                  </div>
                </div>
                {idx < activeEra.events.length - 1 && (
                  <span className="timeline-flow-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="timeline-pointer-line" aria-hidden="true" />
        </div>

        {/* Barra horizontal proporcional de eras */}
        <div className="timeline-track-wrap">
          <div className="timeline-bar" role="group" aria-label="Eras de Geneg">
            {ERAS.map((era) => {
              const pct = ((era.end - era.start) / TOTAL_YEARS) * 100;
              const isActive = activeEraId === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  className={`timeline-segment ${isActive ? 'timeline-segment--active' : ''}`}
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${era.color}, color-mix(in srgb, ${era.color} 72%, #ffffff))`,
                    '--seg-color': era.color,
                  }}
                  onClick={() => setActiveEraId(era.id)}
                  aria-pressed={isActive}
                  title={`${era.num}: ${era.title} (${era.range})`}
                >
                  <span className="timeline-segment-label">
                    {era.num} · {era.title}
                  </span>
                  <span className="timeline-segment-years">{era.range}</span>
                </button>
              );
            })}
          </div>

          <div className="timeline-ticks" aria-hidden="true">
            <span className="timeline-tick timeline-tick--start">Año 0</span>
            <span className="timeline-tick">~8.500 · Era de Revolución</span>
            <span className="timeline-tick">13.340 · Nuevo Génesis</span>
            <span className="timeline-tick timeline-tick--end">15.901 · Presente</span>
          </div>
        </div>
      </section>

      {/* Vista completa en columnas */}
      <section className="timeline-eras-grid" aria-label="Resumen de las tres Eras">
        {ERAS.map((era) => {
          const isActive = activeEraId === era.id;
          return (
            <article
              key={era.id}
              className={`timeline-era-card ${isActive ? 'timeline-era-card--active' : ''}`}
              style={{ '--era-color': era.color }}
              onClick={() => setActiveEraId(era.id)}
            >
              <div>
                <span className="timeline-era-badge">
                  <Sparkles size={12} aria-hidden="true" />
                  {era.num}
                </span>
                <h3 className="timeline-era-title">{era.title}</h3>
                <div className="timeline-era-range">{era.range}</div>
              </div>

              <ul className="timeline-event-list">
                {era.events.map((ev) => (
                  <li key={ev.label} className="timeline-event-item">
                    {ev.year && <span className="timeline-event-year">{ev.year}</span>}
                    <span>{ev.label}</span>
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
