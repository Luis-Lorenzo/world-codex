import React from 'react';
import { Link } from 'react-router-dom';
import { CodexIcon } from './CodexIcon';

/**
 * Banner vertical estilo marcapáginas rectangular con ángulos.
 * Se usa tanto en la portada (categorías) como dentro de Razas, Clases, Mundo y Sistema.
 */
export function BookmarkBanner({
  category,
  to,
  title,
  image,
  icon,
  color,
  glow,
  tint,
  badge,
  ribbon,
  bgFit,
  bgPosition,
  bgColor,
  bgShiftX,
  hoverItems,
  variant = 'home',
  className = '',
}) {
  const target = to || `/categoria/${category?.slug}`;
  const finalTitle = title || category?.title;
  const finalImage = image || category?.banner;
  const finalIcon = icon || category?.icon;
  const finalColor = color || category?.color;
  const finalGlow = glow || category?.glow;
  const finalTint = tint || category?.tint;

  const style = {
    '--bm-color': finalColor,
    '--bm-glow': finalGlow,
    '--bm-tint': finalTint,
  };

  return (
    <Link
      to={target}
      className={`bookmark-banner ${variant === 'entry' ? 'bookmark-banner--entry' : ''} ${
        hoverItems && hoverItems.length > 0 ? 'bookmark-banner--has-hover-list' : ''
      } ${className}`}
      style={style}
      aria-label={`Abrir ${finalTitle}`}
    >
      <span
        className="bookmark-inner"
        style={bgColor ? { backgroundColor: bgColor } : undefined}
      >
        <span
          className={`bookmark-bg ${bgFit === 'contain' ? 'bookmark-bg--contain' : ''}`}
          style={
            finalImage
              ? {
                  backgroundImage: `url(${finalImage})`,
                  ...(bgFit ? { backgroundSize: bgFit } : {}),
                  ...(bgPosition ? { backgroundPosition: bgPosition } : {}),
                  ...(bgColor ? { backgroundColor: bgColor } : {}),
                  ...(bgShiftX ? { transform: `translateX(${bgShiftX})` } : {}),
                }
              : undefined
          }
          aria-hidden="true"
        />
        <span className="bookmark-tint" aria-hidden="true" />
        <span className="bookmark-vignette" aria-hidden="true" />
        <span className="bookmark-sheen" aria-hidden="true" />

        {hoverItems && hoverItems.length > 0 && (
          <span className="bookmark-hover-overlay" aria-hidden="true">
            <span className="bookmark-hover-label">Subclases</span>
            <span className="bookmark-hover-list">
              {hoverItems.map((name) => (
                <span key={name} className="bookmark-hover-item">
                  {name}
                </span>
              ))}
            </span>
          </span>
        )}

        <span className="bookmark-frame" aria-hidden="true" />
        <span className="bookmark-top-gem" aria-hidden="true" />

        {ribbon && (
          <span className="bookmark-corner-ribbon" aria-hidden="true">
            {ribbon}
          </span>
        )}

        <span className="bookmark-content">
          {variant === 'home' && (
            <span className="bookmark-icon-wrap">
              <CodexIcon name={finalIcon} size={30} />
            </span>
          )}
          {badge && <span className="bookmark-badge">{badge}</span>}
          <span className="bookmark-title">{finalTitle}</span>
          <span className="bookmark-ornament" aria-hidden="true">
            <span className="bookmark-ornament-line" />
            <span className="bookmark-ornament-diamond" />
            <span className="bookmark-ornament-line" />
          </span>
        </span>
      </span>
    </Link>
  );
}
