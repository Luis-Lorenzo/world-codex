import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <span className="footer-brand">WORLD CODEX</span>
          <span> — Enciclopedia interactiva de lore de fantasía</span>
        </div>
        <div>
          <Link to="/buscar" className="breadcrumb-link">
            Buscador del archivo
          </Link>
        </div>
      </div>
    </footer>
  );
}
