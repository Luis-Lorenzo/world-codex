import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getCategoryBySlug } from '../data';

export function RelatedLinks({ entries = [] }) {
  if (!entries.length) {
    return (
      <div className="pending-placeholder">
        <span>
          Sin enlaces relacionados todavía. Añade referencias en el campo <code>related</code> de
          esta entrada para interconectar elementos del códice.
        </span>
      </div>
    );
  }

  return (
    <div className="related-links-grid">
      {entries.map((entry) => {
        const category = getCategoryBySlug(entry.category);
        return (
          <Link
            key={`${entry.category}/${entry.slug}`}
            to={`/categoria/${entry.category}/${entry.slug}`}
            className="related-link-card"
          >
            <div>
              <span className="related-link-title">{entry.title}</span>
              <span className="related-link-cat">
                {category ? category.title : entry.category}
              </span>
            </div>
            <ArrowUpRight size={16} className="related-link-arrow" aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}
