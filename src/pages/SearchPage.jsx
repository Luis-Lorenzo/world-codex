import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCategoryBySlug, searchCodex } from '../data';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { Banner } from '../components/Banner';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { categories, entries } = searchCodex(query);
  const totalResults = categories.length + entries.length;

  const handleSearch = (nextValue) => {
    if (nextValue) {
      setSearchParams({ q: nextValue }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="container page-transition">
      <Breadcrumbs items={[{ label: 'Buscador' }]} />

      <section className="home-hero" style={{ paddingTop: '24px' }}>
        <h1 className="hero-title" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)' }}>
          Buscar en el Códice
        </h1>
        <p className="hero-subtitle">
          Explora categorías, plantillas y, conforme añadas contenido, todo el lore de tu
          universo.
        </p>
        <div className="hero-search-wrap">
          <SearchBar
            size="large"
            initialQuery={query}
            onSearch={handleSearch}
            placeholder="Escribe un término (p. ej. Elfos, Razas, Magia...)"
          />
        </div>
      </section>

      <div className="codex-divider" aria-hidden="true">
        <span className="codex-divider-gem" />
      </div>

      {!query.trim() ? (
        <div className="empty-state">
          <h3>Introduce un término de búsqueda</h3>
          <p>
            El buscador rastrea los títulos, descripciones y el contenido de todas las
            categorías y entradas del códice.
          </p>
        </div>
      ) : totalResults === 0 ? (
        <div className="empty-state">
          <h3>Sin resultados para «{query}»</h3>
          <p>
            No se encontraron categorías ni entradas que coincidan con tu búsqueda. Prueba
            con otra palabra clave.
          </p>
        </div>
      ) : (
        <div className="entry-sections">
          {categories.length > 0 && (
            <section>
              <div className="section-header-bar">
                <h2 className="section-heading">Categorías</h2>
                <span className="section-count">{categories.length}</span>
              </div>
              <div className="banners-stack">
                {categories.map((cat) => (
                  <Banner
                    key={cat.slug}
                    title={cat.title}
                    description={cat.description}
                    image={cat.banner}
                    to={`/categoria/${cat.slug}`}
                    icon={cat.icon}
                    tag="Categoría"
                    variant="compact"
                    indicatorLabel="Abrir categoría"
                  />
                ))}
              </div>
            </section>
          )}

          {entries.length > 0 && (
            <section>
              <div className="section-header-bar">
                <h2 className="section-heading">Entradas</h2>
                <span className="section-count">{entries.length}</span>
              </div>
              <div className="banners-stack">
                {entries.map((entry) => {
                  const category = getCategoryBySlug(entry.category);
                  return (
                    <Banner
                      key={`${entry.category}/${entry.slug}`}
                      title={entry.title}
                      description={entry.shortDescription}
                      image={entry.banner || category?.banner}
                      to={`/categoria/${entry.category}/${entry.slug}`}
                      icon={category?.icon}
                      tag={category ? category.title : entry.category}
                      status={entry.status}
                      variant="compact"
                      indicatorLabel="Ver ficha"
                    />
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
