import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

/**
 * Migas de pan para regresar fácilmente a portada y categorías anteriores.
 * @param {Array<{label: string, to?: string}>} items
 */
export function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Ruta de navegación">
      <Link to="/" className="breadcrumb-link">
        <Home size={14} aria-hidden="true" />
        <span>Portada</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight size={14} className="breadcrumb-sep" aria-hidden="true" />
            {item.to && !isLast ? (
              <Link to={item.to} className="breadcrumb-link">
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumb-current" aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
