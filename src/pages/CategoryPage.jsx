import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getCategoryBySlug, getEntriesByCategory } from '../data';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BookmarkBanner } from '../components/BookmarkBanner';
import { ClasesShowcase } from '../components/ClasesShowcase';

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
  const isClases = category.slug === 'clases';

  if (isClases && entries.length > 0) {
    return <ClasesShowcase category={category} entries={entries} />;
  }

  // Separar entradas principales de subgrupos (por ejemplo, subrazas de Mutantes)
  const mainEntries = entries.filter((e) => !e.group);
  const groupedMap = entries.reduce((acc, entry) => {
    if (!entry.group) return acc;
    if (!acc[entry.group]) acc[entry.group] = [];
    acc[entry.group].push(entry);
    return acc;
  }, {});
  const groups = Object.entries(groupedMap);

  return (
    <div
      className="container container--showcase page-transition"
      style={{
        '--cat-color': category.color,
        '--cat-glow': category.glow,
      }}
    >
      <Breadcrumbs items={[{ label: category.title }]} />

      {entries.length === 0 ? (
        <div className="empty-category-page">
          <p className="empty-category-text">Esta sección está vacía por ahora.</p>
          <Link to="/" className="codex-button">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Volver a la portada</span>
          </Link>
        </div>
      ) : (
        <section
          aria-label={`Entradas en ${category.title}`}
          className={`category-showcase ${isClases ? 'category-showcase--clases' : ''}`}
        >
          <div
            className={`bookmarks-grid bookmarks-grid--entries ${
              isClases
                ? 'bookmarks-grid--clases-row'
                : category.slug === 'razas'
                  ? 'bookmarks-grid--razas-flex'
                  : 'bookmarks-grid--centered-entries'
            }`}
          >
            {mainEntries.map((entry, idx) => {
              const isMutantStart =
                category.slug === 'razas' &&
                entry.ribbon === 'Mutante' &&
                (idx === 0 || mainEntries[idx - 1].ribbon !== 'Mutante');
              return (
                <React.Fragment key={entry.slug}>
                  {isMutantStart && (
                    <div className="razas-inline-divider" role="separator" aria-label="Mutantes">
                      <span className="razas-inline-divider-line" aria-hidden="true" />
                      <span className="razas-inline-divider-label">Mutantes</span>
                      <span className="razas-inline-divider-line" aria-hidden="true" />
                    </div>
                  )}
                  <BookmarkBanner
                    variant="entry"
                    to={`/categoria/${category.slug}/${entry.slug}`}
                    title={entry.title}
                    image={entry.banner || category.banner}
                    icon={category.icon}
                    color={entry.nonPlayable ? '#7C5DA8' : entry.color || category.color}
                    glow={entry.nonPlayable ? '#C4A8F0' : entry.glow || category.glow}
                    tint={
                      entry.nonPlayable
                        ? 'rgba(64, 38, 102, 0.56)'
                        : entry.tint || category.tint
                    }
                    badge={entry.badge}
                    ribbon={entry.ribbon}
                    hoverItems={
                      isClases && entry.subclasses
                        ? entry.subclasses.map((s) => s.name)
                        : undefined
                    }
                    bgFit={entry.bgFit}
                    bgPosition={entry.bgPosition}
                    bgColor={entry.bgColor}
                    bgShiftX={entry.bgShiftX}
                  />
                </React.Fragment>
              );
            })}
          </div>

          {groups.map(([groupName, groupEntries]) => (
            <div key={groupName} className="category-subgroup">
              <div className="codex-divider" aria-hidden="true">
                <span className="codex-divider-gem" />
              </div>
              <div className="section-header-bar section-header-bar--centered">
                <h2 className="section-heading category-subgroup-title">
                  {groupName}
                </h2>
              </div>
              <div className="bookmarks-grid bookmarks-grid--entries bookmarks-grid--centered-entries">
                {groupEntries.map((entry) => (
                  <BookmarkBanner
                    key={entry.slug}
                    variant="entry"
                    to={`/categoria/${category.slug}/${entry.slug}`}
                    title={entry.title}
                    image={entry.banner || category.banner}
                    icon={category.icon}
                    color={entry.nonPlayable ? '#7C5DA8' : entry.color || category.color}
                    glow={entry.nonPlayable ? '#C4A8F0' : entry.glow || category.glow}
                    tint={
                      entry.nonPlayable
                        ? 'rgba(64, 38, 102, 0.56)'
                        : entry.tint || category.tint
                    }
                    badge={entry.nonPlayable ? entry.badge : undefined}
                    bgFit={entry.bgFit}
                    bgPosition={entry.bgPosition}
                    bgColor={entry.bgColor}
                    bgShiftX={entry.bgShiftX}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
