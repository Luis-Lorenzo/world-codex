import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { getCategoryBySlug, getEntriesByCategory } from '../data';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Banner } from '../components/Banner';

export function CategoryPage() {
  const { categorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return (
      <div className="container page-transition">
        <Breadcrumbs items={[{ label: 'Categoría no encontrada' }]} />
        <div className="empty-state">
          <h2>Categoría no encontrada</h2>
          <p>El apartado solicitado no existe en este códice.</p>
          <Link to="/" className="codex-button">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Volver a la portada</span>
          </Link>
        </div>
      </div>
    );
  }

  const entries = getEntriesByCategory(category.slug);

  return (
    <div className="container page-transition">
      <Breadcrumbs items={[{ label: category.title }]} />

      <Banner
        title={category.title}
        description={category.description}
        image={category.banner}
        icon={category.icon}
        tag="Categoría principal"
        variant="hero"
        HeadingTag="h1"
      />

      <div className="notice-banner" role="note">
        <Info size={18} aria-hidden="true" />
        <span>
          Esta categoría contiene actualmente plantillas estructurales sin lore oficial
          inventado. Añade o edita sus entradas en{' '}
          <code>src/data/entries/</code> cuando quieras incorporar la información real de tu
          campaña.
        </span>
      </div>

      <section aria-label={`Entradas en ${category.title}`}>
        <div className="section-header-bar">
          <h2 className="section-heading">Entradas y plantillas</h2>
          <span className="section-count">
            {entries.length === 1 ? '1 elemento' : `${entries.length} elementos`}
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="empty-state">
            <h3>Contenido pendiente</h3>
            <p>
              Todavía no se han añadido entradas a {category.title}. Puedes crear nuevas
              entradas en su archivo de datos correspondiente.
            </p>
            <Link to="/" className="codex-button">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Explorar otras categorías</span>
            </Link>
          </div>
        ) : (
          <div className="banners-stack">
            {entries.map((entry) => (
              <Banner
                key={entry.slug}
                title={entry.title}
                description={entry.shortDescription}
                image={entry.banner || category.banner}
                to={`/categoria/${category.slug}/${entry.slug}`}
                tag={category.entryLabel}
                icon={category.icon}
                status={entry.status}
                variant="compact"
                indicatorLabel="Ver ficha"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
