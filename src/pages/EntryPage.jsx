import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  getCategoryBySlug,
  getEntryBySlugs,
  resolveRelatedEntries,
} from '../data';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Banner } from '../components/Banner';
import { ContentSection } from '../components/ContentSection';
import { RelatedLinks } from '../components/RelatedLinks';
import { StatusBadge } from '../components/StatusBadge';

export function EntryPage() {
  const { categorySlug, entrySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);
  const entry = getEntryBySlugs(categorySlug, entrySlug);

  if (!category || !entry) {
    return (
      <div className="container page-transition">
        <Breadcrumbs
          items={[
            ...(category
              ? [{ label: category.title, to: `/categoria/${category.slug}` }]
              : []),
            { label: 'Entrada no encontrada' },
          ]}
        />
        <div className="empty-state">
          <h2>Entrada no encontrada</h2>
          <p>El registro que buscas no existe o aún no ha sido añadido al archivo.</p>
          <Link
            to={category ? `/categoria/${category.slug}` : '/'}
            className="codex-button"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{category ? `Volver a ${category.title}` : 'Volver a la portada'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const sections =
    entry.sections && entry.sections.length > 0
      ? entry.sections
      : (category.defaultSections || []).map((s) => ({ ...s, content: null }));

  const relatedEntries = resolveRelatedEntries(entry.related);
  const metadataEntries = Object.entries(entry.metadata || {});

  return (
    <div className="container page-transition">
      <Breadcrumbs
        items={[
          { label: category.title, to: `/categoria/${category.slug}` },
          { label: entry.title },
        ]}
      />

      <Banner
        title={entry.title}
        description={entry.shortDescription}
        image={entry.banner || category.banner}
        icon={category.icon}
        tag={`${category.title} · ${category.entryLabel}`}
        status={entry.status}
        variant="hero"
        HeadingTag="h1"
      />

      <div className="entry-layout">
        <div className="entry-sections">
          {sections.map((section) => (
            <ContentSection
              key={section.id}
              id={section.id}
              title={section.title}
              content={section.content}
            />
          ))}

          <article id="enlaces-relacionados" className="content-section">
            <div className="content-section-header">
              <h2 className="content-section-title">Elementos relacionados</h2>
            </div>
            <RelatedLinks entries={relatedEntries} />
          </article>
        </div>

        <aside className="entry-sidebar" aria-label="Ficha e índice de navegación">
          <div className="sidebar-card">
            <h3 className="sidebar-card-title">Registro del Códice</h3>
            <div className="sidebar-meta-list">
              <div className="sidebar-meta-row">
                <span className="sidebar-meta-label">Categoría</span>
                <Link
                  to={`/categoria/${category.slug}`}
                  className="sidebar-meta-value breadcrumb-link"
                >
                  {category.shortTitle}
                </Link>
              </div>
              <div className="sidebar-meta-row">
                <span className="sidebar-meta-label">Estado</span>
                <StatusBadge status={entry.status} />
              </div>
              {metadataEntries.map(([key, value]) => (
                <div key={key} className="sidebar-meta-row">
                  <span className="sidebar-meta-label">{key}</span>
                  <span className="sidebar-meta-value">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <nav className="sidebar-card" aria-label="Índice de secciones">
            <h3 className="sidebar-card-title">Índice</h3>
            <ul className="toc-list">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="toc-link">
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#enlaces-relacionados" className="toc-link">
                  Elementos relacionados
                </a>
              </li>
            </ul>
          </nav>

          <Link to={`/categoria/${category.slug}`} className="codex-button">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Volver a {category.shortTitle}</span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
