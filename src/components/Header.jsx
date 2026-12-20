import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookMarked, Menu, X } from 'lucide-react';
import { CATEGORIES } from '../data';
import { SearchBar } from './SearchBar';
import { CodexIcon } from './CodexIcon';

const QUICK_NAV = CATEGORIES.slice(0, 5);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label="Ir a la portada de World Codex">
          <span className="brand-emblem">
            <BookMarked size={18} aria-hidden="true" />
          </span>
          <span className="brand-text">
            <span className="brand-title">WORLD CODEX</span>
            <span className="brand-subtitle">Archivo Arcano</span>
          </span>
        </Link>

        <nav className="header-nav" aria-label="Navegación principal">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Portada
          </NavLink>
          {QUICK_NAV.map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/categoria/${cat.slug}`}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {cat.shortTitle}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <SearchBar placeholder="Buscar en el códice..." />
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-codex-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-codex-menu"
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
      >
        <SearchBar placeholder="Buscar en el códice..." size="large" />
        <div className="mobile-drawer-links">
          <Link to="/" className="mobile-drawer-link">
            <BookMarked size={16} aria-hidden="true" />
            <span>Portada</span>
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categoria/${cat.slug}`}
              className="mobile-drawer-link"
            >
              <CodexIcon name={cat.icon} size={16} />
              <span>{cat.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
