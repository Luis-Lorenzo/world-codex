import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, KeyRound, ExternalLink, LogOut, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  GH_OWNER,
  GH_REPO,
  GH_OVERRIDES_PATH,
  getGitHubUser,
  hasGitHubToken,
  verifyGitHubToken,
  saveGitHubSession,
  clearGitHubSession,
} from '../data/githubSync';

const TOKEN_CREATE_URL = 'https://github.com/settings/personal-access-tokens/new';

export function DmModeModal({ open, onClose }) {
  const [tokenInput, setTokenInput] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(hasGitHubToken());
  const [username, setUsername] = useState(getGitHubUser());

  useEffect(() => {
    if (!open) return;
    setConnected(hasGitHubToken());
    setUsername(getGitHubUser());
    setTokenInput('');
    setError('');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleConnect = async (e) => {
    e.preventDefault();
    setError('');
    setChecking(true);
    const res = await verifyGitHubToken(tokenInput);
    setChecking(false);

    if (!res.ok) {
      setError(res.error || 'No se pudo verificar el token.');
      return;
    }

    saveGitHubSession(tokenInput, res.login);
    setConnected(true);
    setUsername(res.login);
    setTokenInput('');
  };

  const handleDisconnect = () => {
    clearGitHubSession();
    setConnected(false);
    setUsername('');
    setError('');
  };

  return (
    <div
      className="dm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="dm-modal">
        <header className="dm-modal-header">
          <div className="dm-modal-title-wrap">
            <span className={`dm-modal-icon ${connected ? 'is-connected' : ''}`} aria-hidden="true">
              {connected ? <ShieldCheck size={18} /> : <KeyRound size={18} />}
            </span>
            <div>
              <h2 id="dm-modal-title" className="dm-modal-title">
                Modo DM · Guardado en GitHub
              </h2>
              <p className="dm-modal-subtitle">
                {GH_OWNER}/{GH_REPO} → <code>{GH_OVERRIDES_PATH}</code>
              </p>
            </div>
          </div>
          <button
            type="button"
            className="dm-modal-close"
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            <X size={18} />
          </button>
        </header>

        <div className="dm-modal-body">
          {connected ? (
            <div className="dm-connected-box">
              <div className="dm-connected-status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>Conectado como @{username || GH_OWNER}</strong>
                  <p>
                    Cada vez que pulses <strong>Guardar</strong> en cualquier ficha, el cambio se
                    subirá automáticamente a GitHub y se publicará en la web en ~40 segundos.
                  </p>
                </div>
              </div>
              <div className="dm-modal-actions">
                <button
                  type="button"
                  className="codex-button codex-button--sm codex-button--ghost"
                  onClick={handleDisconnect}
                >
                  <LogOut size={14} aria-hidden="true" />
                  <span>Desconectar Modo DM</span>
                </button>
                <button
                  type="button"
                  className="codex-button codex-button--sm codex-button--primary"
                  onClick={onClose}
                >
                  Listo
                </button>
              </div>
            </div>
          ) : (
            <>
              <ol className="dm-steps">
                <li>
                  Crea un{' '}
                  <a href={TOKEN_CREATE_URL} target="_blank" rel="noopener noreferrer">
                    Fine-grained Personal Access Token en GitHub{' '}
                    <ExternalLink size={12} style={{ verticalAlign: '-1px' }} aria-hidden="true" />
                  </a>
                  .
                </li>
                <li>
                  En <strong>Repository access</strong>, elige <em>Only select repositories</em> →{' '}
                  <code>{GH_OWNER}/{GH_REPO}</code>.
                </li>
                <li>
                  En <strong>Permissions → Repository permissions</strong>, marca{' '}
                  <strong>Contents: Read and write</strong> y genera el token.
                </li>
              </ol>

              <form className="dm-form" onSubmit={handleConnect}>
                <label htmlFor="dm-gh-token" className="dm-label">
                  GitHub Personal Access Token
                </label>
                <input
                  id="dm-gh-token"
                  type="password"
                  className="dm-input"
                  placeholder="github_pat_..."
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  autoFocus
                  required
                />
                <p className="dm-hint">
                  El token se guarda únicamente en el navegador de este dispositivo y solo se envía a{' '}
                  <code>api.github.com</code>.
                </p>

                {error && (
                  <div className="dm-error" role="alert">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="dm-modal-actions">
                  <button
                    type="button"
                    className="codex-button codex-button--sm codex-button--ghost"
                    onClick={onClose}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="codex-button codex-button--sm codex-button--primary"
                    disabled={checking || !tokenInput.trim()}
                  >
                    {checking ? (
                      <>
                        <Loader2 size={14} className="dm-spin" aria-hidden="true" />
                        <span>Verificando…</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={14} aria-hidden="true" />
                        <span>Conectar y verificar</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
