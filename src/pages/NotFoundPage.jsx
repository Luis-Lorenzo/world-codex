import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function NotFoundPage() {
  return (
    <div className="container page-transition">
      <Breadcrumbs items={[{ label: 'Página no encontrada' }]} />
      <div className="empty-state">
        <h1>404</h1>
        <p>Esta página no figura en los archivos de World Codex.</p>
        <Link to="/" className="codex-button">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Volver a la portada</span>
        </Link>
      </div>
    </div>
  );
}
