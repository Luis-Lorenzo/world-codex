import React from 'react';
import { ScrollText } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

/**
 * Sección modular para una página individual.
 * Si `content` es null o vacío, muestra un indicador elegante de contenido pendiente.
 */
export function ContentSection({ id, title, content }) {
  const isEmpty =
    content === null ||
    content === undefined ||
    (typeof content === 'string' && content.trim() === '') ||
    (Array.isArray(content) && content.length === 0);

  return (
    <article id={id} className="content-section">
      <div className="content-section-header">
        <h2 className="content-section-title">{title}</h2>
        {isEmpty && <StatusBadge status="pending" label="Pendiente" />}
      </div>

      {isEmpty ? (
        <div className="pending-placeholder">
          <ScrollText size={16} aria-hidden="true" />
          <span>
            Contenido pendiente. Edita el archivo de datos correspondiente en{' '}
            <code>src/data/entries/</code> para añadir la información oficial de tu universo.
          </span>
        </div>
      ) : Array.isArray(content) ? (
        <ul className="content-section-list">
          {content.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      ) : (
        <div className="content-section-body">{content}</div>
      )}
    </article>
  );
}
