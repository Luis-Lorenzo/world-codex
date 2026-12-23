import React from 'react';
import '../styles/estelares-backdrop.css';

// Constelación y estrellas para la mitad nocturna derecha (coordenadas en viewBox 0..1000 x 0..1000)
const NIGHT_STARS = [
  { x: 540, y: 78, r: 1.4, o: 0.75, tw: 'a' },
  { x: 595, y: 142, r: 1.9, o: 0.9, tw: 'b' },
  { x: 642, y: 54, r: 1.2, o: 0.65, tw: 'c' },
  { x: 688, y: 118, r: 2.3, o: 0.95, tw: 'a' },
  { x: 735, y: 68, r: 1.3, o: 0.7, tw: 'b' },
  { x: 792, y: 152, r: 1.8, o: 0.88, tw: 'c' },
  { x: 848, y: 86, r: 2.5, o: 1, tw: 'a' },
  { x: 912, y: 62, r: 1.5, o: 0.82, tw: 'b' },
  { x: 958, y: 134, r: 1.9, o: 0.9, tw: 'c' },
  { x: 562, y: 238, r: 1.1, o: 0.6, tw: 'b' },
  { x: 618, y: 294, r: 2.1, o: 0.92, tw: 'a' },
  { x: 676, y: 248, r: 1.4, o: 0.72, tw: 'c' },
  { x: 744, y: 278, r: 1.6, o: 0.85, tw: 'b' },
  { x: 818, y: 224, r: 1.2, o: 0.68, tw: 'a' },
  { x: 874, y: 266, r: 2.2, o: 0.96, tw: 'c' },
  { x: 936, y: 232, r: 1.5, o: 0.78, tw: 'a' },
  { x: 978, y: 312, r: 1.3, o: 0.7, tw: 'b' },
  { x: 548, y: 396, r: 1.3, o: 0.66, tw: 'c' },
  { x: 604, y: 446, r: 1.7, o: 0.82, tw: 'a' },
  { x: 668, y: 382, r: 1.2, o: 0.64, tw: 'b' },
  { x: 722, y: 438, r: 2.4, o: 0.95, tw: 'c' },
  { x: 786, y: 392, r: 1.4, o: 0.74, tw: 'a' },
  { x: 852, y: 448, r: 1.8, o: 0.88, tw: 'b' },
  { x: 918, y: 404, r: 1.3, o: 0.72, tw: 'c' },
  { x: 964, y: 472, r: 2.1, o: 0.9, tw: 'a' },
  { x: 572, y: 558, r: 1.5, o: 0.75, tw: 'b' },
  { x: 634, y: 612, r: 1.2, o: 0.65, tw: 'c' },
  { x: 698, y: 564, r: 2.0, o: 0.9, tw: 'a' },
  { x: 758, y: 626, r: 1.4, o: 0.78, tw: 'b' },
  { x: 826, y: 576, r: 2.3, o: 0.94, tw: 'c' },
  { x: 892, y: 618, r: 1.3, o: 0.7, tw: 'a' },
  { x: 948, y: 584, r: 1.7, o: 0.86, tw: 'b' },
  { x: 554, y: 718, r: 1.2, o: 0.62, tw: 'c' },
  { x: 616, y: 768, r: 1.9, o: 0.88, tw: 'a' },
  { x: 682, y: 732, r: 1.3, o: 0.7, tw: 'b' },
  { x: 746, y: 794, r: 2.2, o: 0.94, tw: 'c' },
  { x: 808, y: 742, r: 1.5, o: 0.8, tw: 'a' },
  { x: 876, y: 786, r: 1.8, o: 0.86, tw: 'b' },
  { x: 938, y: 728, r: 2.4, o: 0.98, tw: 'c' },
  { x: 974, y: 816, r: 1.3, o: 0.72, tw: 'a' },
  { x: 584, y: 882, r: 1.4, o: 0.72, tw: 'b' },
  { x: 652, y: 924, r: 2.0, o: 0.88, tw: 'c' },
  { x: 718, y: 892, r: 1.2, o: 0.64, tw: 'a' },
  { x: 794, y: 936, r: 1.7, o: 0.84, tw: 'b' },
  { x: 864, y: 898, r: 2.1, o: 0.92, tw: 'c' },
  { x: 928, y: 946, r: 1.5, o: 0.78, tw: 'a' },
];

// Estrellas protagonistas de 4 puntas en la mitad nocturna
const HERO_STARS = [
  { x: 848, y: 86, s: 13, tw: 'a' },
  { x: 688, y: 118, s: 9, tw: 'b' },
  { x: 938, y: 232, s: 10, tw: 'c' },
  { x: 722, y: 438, s: 11, tw: 'a' },
  { x: 826, y: 576, s: 12, tw: 'b' },
  { x: 938, y: 728, s: 14, tw: 'c' },
  { x: 616, y: 768, s: 8, tw: 'a' },
];

// Brasas doradas ascendentes para la mitad solar izquierda
const SOLAR_EMBERS = [
  { left: '6%', size: 4, delay: '0s', dur: '11s' },
  { left: '12%', size: 3, delay: '-3.5s', dur: '9.5s' },
  { left: '18%', size: 5, delay: '-6s', dur: '13s' },
  { left: '24%', size: 3, delay: '-1.8s', dur: '10s' },
  { left: '29%', size: 4, delay: '-8.2s', dur: '12s' },
  { left: '34%', size: 3, delay: '-4.4s', dur: '9s' },
  { left: '39%', size: 5, delay: '-7.1s', dur: '14s' },
  { left: '43%', size: 3, delay: '-2.6s', dur: '11.5s' },
  { left: '15%', size: 2.5, delay: '-5.2s', dur: '8.5s' },
  { left: '27%', size: 2.5, delay: '-9.4s', dur: '10.5s' },
  { left: '37%', size: 3.5, delay: '-0.9s', dur: '12.5s' },
  { left: '9%', size: 3.5, delay: '-7.8s', dur: '13.5s' },
];

export function EstelaresBackdrop() {
  return (
    <div className="estelares-cosmos-bg" aria-hidden="true">
      {/* Base dual: Sol dorado ardiente a la izquierda -> Noche profunda a la derecha */}
      <div className="estelares-bg-base" />

      {/* Mitad izquierda: Corona solar + lenguas de fuego orgánicas */}
      <div className="estelares-solar-corona" />
      <div className="estelares-solar-flames estelares-solar-flames--a" />
      <div className="estelares-solar-flames estelares-solar-flames--b" />

      {/* Brasas doradas flotando suavemente hacia arriba */}
      <div className="estelares-embers">
        {SOLAR_EMBERS.map((e, i) => (
          <span
            key={i}
            className="estelares-ember"
            style={{
              left: e.left,
              width: `${e.size}px`,
              height: `${e.size}px`,
              animationDelay: e.delay,
              animationDuration: e.dur,
            }}
          />
        ))}
      </div>

      {/* Costura atmosférica de eclipse en el centro */}
      <div className="estelares-eclipse-seam" />

      {/* Mitad derecha: Nebulosas nocturnas + halo lunar + campo estelar SVG */}
      <div className="estelares-night-nebula" />
      <div className="estelares-lunar-glow" />

      <svg
        className="estelares-starfield-svg"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="estStarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor="#d8e6ff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#9ab8ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Polvo estelar fino */}
        {NIGHT_STARS.map((st, idx) => (
          <circle
            key={idx}
            cx={st.x}
            cy={st.y}
            r={st.r}
            fill="#eef4ff"
            opacity={st.o}
            className={`est-star est-star--${st.tw}`}
          />
        ))}

        {/* Estrellas protagonistas de 4 puntas */}
        {HERO_STARS.map((hs, idx) => (
          <g
            key={idx}
            transform={`translate(${hs.x} ${hs.y})`}
            className={`est-hero-star est-star--${hs.tw}`}
          >
            <circle r={hs.s * 1.15} fill="url(#estStarGlow)" opacity="0.45" />
            <path
              d={`M 0 ${-hs.s} Q 0 0 ${hs.s} 0 Q 0 0 0 ${hs.s} Q 0 0 ${-hs.s} 0 Q 0 0 0 ${-hs.s} Z`}
              fill="#ffffff"
            />
          </g>
        ))}
      </svg>

      {/* Viñeta cinematográfica perimetral */}
      <div className="estelares-vignette" />
    </div>
  );
}
