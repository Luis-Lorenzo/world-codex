import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CodexIcon } from './CodexIcon';
import { StatusBadge } from './StatusBadge';

/**
 * Banner horizontal panorámico reutilizable (elemento visual principal).
 * Si recibe `to`, se comporta como enlace interactivo con resplandor y zoom suave.
 * Si no recibe `to`, funciona como cabecera panorámica (`variant="hero"`).
 */
export function Banner({
  title,
  description,
  image,
  to,
  tag,
  icon,
  status,
  indicatorLabel = 'Explorar',
  variant = 'default',
  HeadingTag = 'h2',
}) {
  const classes = ['codex-banner'];
  if (variant === 'compact') classes.push('codex-banner--compact');
  if (variant === 'hero') classes.push('codex-banner--hero');

  const content = (
    <>
      <div
        className={`codex-banner-bg ${image ? '' : 'codex-banner-bg--fallback'}`}
        style={image ? { backgroundImage: `url(${image})` } : undefined}
        aria-hidden="true"
      />
      <div className="codex-banner-overlay" aria-hidden="true" />
      <div className="codex-banner-content">
        <div className="codex-banner-info">
          {(tag || status) && (
            <div className="codex-banner-meta">
              {tag && (
                <span className="codex-banner-tag">
                  {icon && <CodexIcon name={icon} size={13} />}
                  <span>{tag}</span>
                </span>
              )}
              {status && <StatusBadge status={status} />}
            </div>
          )}
          <HeadingTag className="codex-banner-title">{title}</HeadingTag>
          {description && <p className="codex-banner-desc">{description}</p>}
        </div>

        {to && (
          <span className="codex-banner-indicator" aria-hidden="true">
            <span>{indicatorLabel}</span>
            <ChevronRight size={16} />
          </span>
        )}
      </div>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes.join(' ')}>
        {content}
      </Link>
    );
  }

  return <section className={classes.join(' ')}>{content}</section>;
}
