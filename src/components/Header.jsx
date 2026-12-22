import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookMarked, Menu, X, Sparkles, Mail, Dices, ExternalLink, ShieldCheck, KeyRound } from 'lucide-react';
import { CATEGORIES } from '../data';
import { hasGitHubToken, onDmStateChange } from '../data/githubSync';
import { SearchBar } from './SearchBar';
import { CodexIcon } from './CodexIcon';
import { DmModeModal } from './DmModeModal';
import '../styles/header.css';

const TABLERO_URL =
  'https://tablero-gb69.onrender.com/mesa/550be908-348b-4c14-b63c-e41fc9d1ddec/sala';

const QUICK_NAV = CATEGORIES;

const DEFAULT_THEME = {
  color: '#C99A3E',
  glow: '#F3D285',
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dmModalOpen, setDmModalOpen] = useState(false);
  const [dmConnected, setDmConnected] = useState(hasGitHubToken());
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const off = onDmStateChange(() => setDmConnected(hasGitHubToken()));
    const onOpenModal = () => setDmModalOpen(true);
    window.addEventListener('world-codex:open-dm-modal', onOpenModal);
    return () => {
      off();
      window.removeEventListener('world-codex:open-dm-modal', onOpenModal);
    };
  }, []);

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

          <a
            href={TABLERO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-tab nav-tab--featured"
            style={{ '--tab-color': '#C84B5B', '--tab-glow': '#FF9AA8' }}
            title="Abrir el tablero virtual en una pestaña nueva"
          >
            <span className="nav-tab-icon" aria-hidden="true">
              <Dices size={15} />
            </span>
            <span>Tablero</span>
            <ExternalLink size={12} className="nav-tab-ext" aria-hidden="true" />
            <span className="nav-tab-rail" aria-hidden="true" />
          </a>
        </nav>

        <div className="header-actions--pro">
          <SearchBar placeholder="Buscar en el códice..." />
          <button
            type="button"
            className={`dm-trigger-btn ${dmConnected ? 'is-connected' : ''}`}
            onClick={() => setDmModalOpen(true)}
            title={
              dmConnected
                ? 'Modo DM activo: guardar sube los cambios directamente a GitHub'
                : 'Configurar Modo DM para guardar cambios directamente en GitHub'
            }
          >
            {dmConnected ? <ShieldCheck size={14} aria-hidden="true" /> : <KeyRound size={14} aria-hidden="true" />}
            <span>Modo DM</span>
            {dmConnected && <span className="dm-trigger-dot" aria-hidden="true" />}
          </button>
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
          <a
            href={TABLERO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-link mobile-drawer-link--featured"
          >
            <Dices size={16} aria-hidden="true" />
            <span>Tablero</span>
            <ExternalLink size={13} style={{ marginLeft: 'auto', opacity: 0.75 }} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="mobile-drawer-link"
            onClick={() => {
              setMenuOpen(false);
              setDmModalOpen(true);
            }}
          >
            {dmConnected ? <ShieldCheck size={16} aria-hidden="true" /> : <KeyRound size={16} aria-hidden="true" />}
            <span>{dmConnected ? 'Modo DM (Activo)' : 'Modo DM · GitHub'}</span>
          </button>
        </div>
      </div>

      <DmModeModal open={dmModalOpen} onClose={() => setDmModalOpen(false)} />
    </header>
  );
}
