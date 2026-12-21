import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookMarked, Menu, X, Sparkles, Mail } from 'lucide-react';
import { CATEGORIES } from '../data';
import { SearchBar } from './SearchBar';
import { CodexIcon } from './CodexIcon';
import '../styles/header.css';

const QUICK_NAV = CATEGORIES;

const DEFAULT_THEME = {
  color: '#C99A3E',
  glow: '#F3D285',
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Detectar la categoría activa (incluso dentro de fichas profundas) para teñir la barra
  const activeCat = QUICK_NAV.find((cat) =>
    location.pathname.startsWith(`/categoria/${cat.slug}`)
  );
  const isBuzon = location.pathname.startsWith('/buzon');
  const headerTheme = isBuzon
    ? { color: '#D48C3B', glow: '#F8C97A' }
    : activeCat
      ? { color: activeCat.color, glow: activeCat.glow }
      : DEFAULT_THEME;

  return (
    <header
      className="site-header"
      style={{
        '--hdr-color': headerTheme.color,
        '--hdr-glow': headerTheme.glow,
      }}
    >
      <div className="header-inner--pro">
        <Link to="/" className="brand-link--pro" aria-label="Ir a la portada de World Codex">
          <span className="brand-crest">
            <BookMarked size={18} aria-hidden="true" />
          </span>
          <span className="brand-text">
            <span className="brand-title">WORLD CODEX</span>
            <span className="brand-subtitle">Archivo Arcano</span>
          </span>
        </Link>

        <nav className="header-nav--pro" aria-label="Navegación principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-tab ${isActive ? 'is-active' : ''}`}
            style={{ '--tab-color': '#C99A3E', '--tab-glow': '#F3D285' }}
          >
            <span className="nav-tab-icon" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            <span>Portada</span>
            <span className="nav-tab-rail" aria-hidden="true" />
            <span className="nav-tab-gem" aria-hidden="true" />
          </NavLink>

          {QUICK_NAV.map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/categoria/${cat.slug}`}
              className={({ isActive }) => `nav-tab ${isActive ? 'is-active' : ''}`}
              style={{ '--tab-color': cat.color, '--tab-glow': cat.glow }}
            >
              <span className="nav-tab-icon" aria-hidden="true">
                <CodexIcon name={cat.icon} size={15} />
              </span>
              <span>{cat.shortTitle}</span>
              <span className="nav-tab-rail" aria-hidden="true" />
              <span className="nav-tab-gem" aria-hidden="true" />
            </NavLink>
          ))}

          <NavLink
            to="/buzon"
            className={({ isActive }) => `nav-tab ${isActive ? 'is-active' : ''}`}
            style={{ '--tab-color': '#D48C3B', '--tab-glow': '#F8C97A' }}
          >
            <span className="nav-tab-icon" aria-hidden="true">
              <Mail size={15} />
            </span>
            <span>Buzón de sugerencias</span>
            <span className="nav-tab-rail" aria-hidden="true" />
            <span className="nav-tab-gem" aria-hidden="true" />
          </NavLink>
        </nav>

        <div className="header-actions--pro">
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
            <Sparkles size={16} aria-hidden="true" />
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
          <Link to="/buzon" className="mobile-drawer-link">
            <Mail size={16} aria-hidden="true" />
            <span>Buzón de sugerencias</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
