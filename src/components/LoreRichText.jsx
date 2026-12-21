import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { LORE_INDEX, segmentLoreText } from '../data/loreIndex';
import '../styles/lore-tooltip.css';

function LorePreviewCard({ preview }) {
  if (!preview) return null;
  const { entity, x, y, below } = preview;

  // Evitar que el mini-banner se salga de los bordes izquierdo/derecho de la ventana
  const clampedX = Math.max(152, Math.min(window.innerWidth - 152, x));

  return createPortal(
    <div
      className={`lore-preview-portal ${below ? 'lore-preview-portal--below' : ''}`}
      style={{
        left: `${clampedX}px`,
        top: `${y}px`,
        '--ref-color': entity.color,
        '--ref-glow': entity.glow,
      }}
      role="tooltip"
    >
      <div className="lore-preview-card">
        <div className="lore-preview-banner">
          {entity.image && (
            <img src={entity.image} alt="" className="lore-preview-img" />
          )}
          <div className="lore-preview-overlay" />
          <div className="lore-preview-top-rail" />
          <span className="lore-preview-kind">{entity.kind}</span>
          {entity.badge && (
            <span className="lore-preview-badge">{entity.badge}</span>
          )}
        </div>
        <div className="lore-preview-body">
          <h4 className="lore-preview-title">{entity.title}</h4>
          {entity.shortDescription && (
            <p className="lore-preview-desc">{entity.shortDescription}</p>
          )}
          <span className="lore-preview-cta">Pulsa para ir a la ficha →</span>
        </div>
      </div>
      {!below && <div className="lore-preview-arrow" />}
    </div>,
    document.body
  );
}

/**
 * Convierte cadenas de texto plano (en TimelineView, EconomyView, etc.)
 * en fragmentos con enlaces interactivos y mini-banner flotante al hacer hover.
 */
export function LoreText({ text }) {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const segments = useMemo(() => segmentLoreText(text), [text]);

  const showPreview = (e, entity) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const below = rect.top < 240;
    setPreview({
      entity,
      x: rect.left + rect.width / 2,
      y: below ? rect.bottom + 10 : rect.top - 10,
      below,
    });
  };

  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'ref' ? (
          <span
            key={`${seg.entity.id}-${idx}`}
            role="link"
            tabIndex={0}
            className="lore-ref"
            style={{
              '--ref-color': seg.entity.color,
              '--ref-glow': seg.entity.glow,
            }}
            onMouseEnter={(e) => showPreview(e, seg.entity)}
            onMouseLeave={() => setPreview(null)}
            onFocus={(e) => showPreview(e, seg.entity)}
            onBlur={() => setPreview(null)}
            onClick={(e) => {
              e.stopPropagation();
              setPreview(null);
              navigate(seg.entity.to);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPreview(null);
                navigate(seg.entity.to);
              }
            }}
          >
            {seg.value}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.value}</React.Fragment>
        )
      )}
      <LorePreviewCard preview={preview} />
    </>
  );
}

/**
 * Procesa HTML de las fichas de Mundo (Northlands, Skylands, Primordia, CUC, Vórtice,
 * Maresmia, Dioses...) e inyecta enlaces interactivos con mini-banner flotante
 * en todas las menciones a Razas, Clases y Subclases sin alterar el formato original.
 */
/**
 * Fusiona etiquetas inline adyacentes idénticas generadas por Word (p. ej.
 * <strong>Unión Confederada de </strong><strong>Maresmia</strong>) para que
 * nombres compuestos de países/razas puedan enlazarse completos.
 */
function mergeAdjacentInlineTags(root) {
  const MERGEABLE = new Set(['STRONG', 'EM', 'B', 'I', 'SPAN']);
  const walk = (el) => {
    let child = el.firstChild;
    while (child) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
        const next = child.nextSibling;
        if (
          next &&
          next.nodeType === Node.ELEMENT_NODE &&
          child.tagName === next.tagName &&
          MERGEABLE.has(child.tagName) &&
          child.className === next.className
        ) {
          while (next.firstChild) {
            child.appendChild(next.firstChild);
          }
          next.remove();
          continue;
        }
      }
      child = child.nextSibling;
    }
  };
  walk(root);
  root.normalize();
}

function enhanceHtmlWithLoreLinks(html, currentSlug = null) {
  if (!html || typeof window === 'undefined') return html || '';

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return html;

  mergeAdjacentInlineTags(root);

  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;
    const tag = parent.tagName;
    if (tag === 'A' || tag === 'SCRIPT' || tag === 'STYLE' || parent.closest('.lore-ref')) {
      continue;
    }
    if (node.nodeValue && node.nodeValue.trim().length > 1) {
      textNodes.push(node);
    }
  }

  for (const textNode of textNodes) {
    const segments = segmentLoreText(textNode.nodeValue, currentSlug);
    if (segments.length === 1 && segments[0].type === 'text') continue;

    const frag = doc.createDocumentFragment();
    for (const seg of segments) {
      if (seg.type === 'text') {
        frag.appendChild(doc.createTextNode(seg.value));
      } else {
        const span = doc.createElement('span');
        span.className = 'lore-ref';
        span.setAttribute('role', 'link');
        span.setAttribute('tabindex', '0');
        span.setAttribute('data-lore-id', seg.entity.id);
        span.style.setProperty('--ref-color', seg.entity.color);
        span.style.setProperty('--ref-glow', seg.entity.glow);
        span.textContent = seg.value;
        frag.appendChild(span);
      }
    }
    textNode.parentNode.replaceChild(frag, textNode);
  }

  return root.innerHTML;
}

export function LoreRichHtml({ html, className = 'codex-prose', currentSlug = null }) {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const enhancedHtml = useMemo(
    () => enhanceHtmlWithLoreLinks(html, currentSlug),
    [html, currentSlug]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const getRefEl = (target) =>
      target instanceof Element ? target.closest('.lore-ref') : null;

    const handleEnter = (e) => {
      const refEl = getRefEl(e.target);
      if (!refEl) return;
      const id = refEl.getAttribute('data-lore-id');
      const entity = LORE_INDEX.entitiesById.get(id);
      if (!entity) return;

      const rect = refEl.getBoundingClientRect();
      const below = rect.top < 240;
      setPreview({
        entity,
        x: rect.left + rect.width / 2,
        y: below ? rect.bottom + 10 : rect.top - 10,
        below,
      });
    };

    const handleLeave = (e) => {
      const refEl = getRefEl(e.target);
      if (!refEl) return;
      if (e.relatedTarget instanceof Element && refEl.contains(e.relatedTarget)) {
        return;
      }
      setPreview(null);
    };

    const handleClick = (e) => {
      const refEl = getRefEl(e.target);
      if (!refEl) return;
      const id = refEl.getAttribute('data-lore-id');
      const entity = LORE_INDEX.entitiesById.get(id);
      if (!entity) return;
      e.preventDefault();
      setPreview(null);
      navigate(entity.to);
    };

    const handleKeyDown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const refEl = getRefEl(e.target);
      if (!refEl) return;
      const id = refEl.getAttribute('data-lore-id');
      const entity = LORE_INDEX.entitiesById.get(id);
      if (!entity) return;
      e.preventDefault();
      setPreview(null);
      navigate(entity.to);
    };

    el.addEventListener('mouseover', handleEnter);
    el.addEventListener('mouseout', handleLeave);
    el.addEventListener('focusin', handleEnter);
    el.addEventListener('focusout', handleLeave);
    el.addEventListener('click', handleClick);
    el.addEventListener('keydown', handleKeyDown);

    return () => {
      el.removeEventListener('mouseover', handleEnter);
      el.removeEventListener('mouseout', handleLeave);
      el.removeEventListener('focusin', handleEnter);
      el.removeEventListener('focusout', handleLeave);
      el.removeEventListener('click', handleClick);
      el.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate, enhancedHtml]);

  return (
    <>
      <div
        ref={containerRef}
        className={className}
        dangerouslySetInnerHTML={{ __html: enhancedHtml }}
      />
      <LorePreviewCard preview={preview} />
    </>
  );
}
