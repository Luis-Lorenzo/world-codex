import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Eye, AlertTriangle } from 'lucide-react';
import {
  getCategoryBySlug,
  getEntryBySlugs,
  getSavedEntryHtml,
  hasSavedOverride,
  saveEntryHtml,
  resetEntryHtml,
  exportCodexBackup,
} from '../data';
import {
  hasGitHubToken,
  onDmStateChange,
  loadPublishedOverrides,
  getCachedPublishedOverride,
  commitOverrideToGitHub,
} from '../data/githubSync';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Banner } from '../components/Banner';
import { BookmarkBanner } from '../components/BookmarkBanner';
import { RichTextEditor } from '../components/RichTextEditor';
import { SubclassRune } from '../components/SubclassRune';
import { EconomyView } from '../components/EconomyView';
import { TimelineView } from '../components/TimelineView';
import { ClassDetailView } from '../components/ClassDetailView';
import { LoreRichHtml } from '../components/LoreRichText';
import { EstelaresBackdrop } from '../components/EstelaresBackdrop';

export function EntryPage() {
  const { categorySlug, entrySlug, subSlug } = useParams();
  const category = getCategoryBySlug(categorySlug);
  const parentEntry = getEntryBySlugs(categorySlug, entrySlug);
  const subentry =
    subSlug && parentEntry?.subentries
      ? parentEntry.subentries.find((s) => s.slug === subSlug) || null
      : null;

  const entry = subSlug ? subentry : parentEntry;
  const storageSlug = subSlug ? `${entrySlug}/${subSlug}` : entrySlug;

  const [isEditing, setIsEditing] = useState(false);
  const [contentHtml, setContentHtml] = useState('');
  const [overrideActive, setOverrideActive] = useState(false);
  const [dmConnected, setDmConnected] = useState(hasGitHubToken());

  useEffect(() => {
    return onDmStateChange(() => setDmConnected(hasGitHubToken()));
  }, []);

  useEffect(() => {
    if (!dmConnected && isEditing) {
      setIsEditing(false);
    }
  }, [dmConnected, isEditing]);

  useEffect(() => {
    if (!entry) return undefined;
    let cancelled = false;

    const applyBestContent = () => {
      const localSaved = getSavedEntryHtml(categorySlug, storageSlug);
      const publishedSaved = getCachedPublishedOverride(categorySlug, storageSlug);
      if (localSaved !== null) {
        setContentHtml(localSaved);
        setOverrideActive(true);
      } else if (publishedSaved !== null) {
        setContentHtml(publishedSaved);
        setOverrideActive(true);
      } else {
        setContentHtml(entry.contentHtml || '<p></p>');
        setOverrideActive(hasSavedOverride(categorySlug, storageSlug));
      }
    };

    applyBestContent();
    setIsEditing(false);

    loadPublishedOverrides().then(() => {
      if (!cancelled) applyBestContent();
    });

    return () => {
      cancelled = true;
    };
  }, [categorySlug, storageSlug, entry]);

  // Teñir suavemente el fondo global con el color propio del banner pulsado
  useEffect(() => {
    const activeColor = entry?.nonPlayable
      ? '#7C5DA8'
      : entry?.color || parentEntry?.color;
    const activeGlow = entry?.nonPlayable
      ? '#C4A8F0'
      : entry?.glow || parentEntry?.glow;
    if (!activeColor) return undefined;

    const body = document.body;
    const prevBg = body.style.backgroundColor;
    const prevImg = body.style.backgroundImage;

    body.style.backgroundColor = `color-mix(in srgb, ${activeColor} 15%, #070d16)`;
    body.style.backgroundImage = `
      radial-gradient(ellipse 80% 45% at 50% -10%, color-mix(in srgb, ${activeGlow || activeColor} 18%, transparent), transparent 70%),
      radial-gradient(ellipse 55% 40% at 88% 22%, color-mix(in srgb, ${activeColor} 16%, transparent), transparent 65%),
      radial-gradient(ellipse 60% 45% at 12% 78%, color-mix(in srgb, ${activeColor} 12%, transparent), transparent 70%)
    `;

    return () => {
      body.style.backgroundColor = prevBg;
      body.style.backgroundImage = prevImg;
    };
  }, [entry, parentEntry]);

  if (!category || !parentEntry || (subSlug && !subentry)) {
    return (
      <div className="container page-transition">
        <Breadcrumbs
          items={[
            ...(category
              ? [{ label: category.title, to: `/categoria/${category.slug}` }]
              : []),
            ...(parentEntry && subSlug
              ? [
                  {
                    label: parentEntry.title,
                    to: `/categoria/${category.slug}/${parentEntry.slug}`,
                  },
                ]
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

  const handleSave = async (nextHtml) => {
    const okLocal = saveEntryHtml(categorySlug, storageSlug, nextHtml);
    if (okLocal) {
      setContentHtml(nextHtml);
      setOverrideActive(true);
    }

    if (hasGitHubToken()) {
      const ghRes = await commitOverrideToGitHub({
        categorySlug,
        storageSlug,
        html: nextHtml,
        entryTitle: entry.title,
      });
      if (ghRes.ok) {
        resetEntryHtml(categorySlug, storageSlug);
        setContentHtml(nextHtml);
        setOverrideActive(true);
        return { ok: true, mode: 'github', commitUrl: ghRes.commitUrl };
      }
      return {
        ok: false,
        mode: 'github-error',
        error: ghRes.error || 'No se pudo subir a GitHub (guardado localmente).',
      };
    }

    return { ok: okLocal, mode: 'local' };
  };

  const handleReset = async () => {
    const hasPublished = getCachedPublishedOverride(categorySlug, storageSlug) !== null;
    const confirmMsg =
      hasPublished && hasGitHubToken()
        ? '¿Restaurar el texto original? Se borrará tu copia local y también la versión guardada en GitHub.'
        : '¿Restaurar el texto original? Se perderán tus cambios locales en esta entrada.';
    if (!window.confirm(confirmMsg)) {
      return;
    }

    resetEntryHtml(categorySlug, storageSlug);

    if (hasPublished && hasGitHubToken()) {
      const ghRes = await commitOverrideToGitHub({
        categorySlug,
        storageSlug,
        html: null,
        entryTitle: entry.title,
      });
      if (!ghRes.ok) {
        window.alert(ghRes.error || 'Se borró en local, pero falló al restaurar en GitHub.');
      }
    }

    const remainingPublished = getCachedPublishedOverride(categorySlug, storageSlug);
    setContentHtml(remainingPublished !== null ? remainingPublished : entry.contentHtml || '<p></p>');
    setOverrideActive(remainingPublished !== null);
  };

  const openDmModal = () => {
    window.dispatchEvent(new CustomEvent('world-codex:open-dm-modal'));
  };

  const useSplitLayout = category.slug === 'clases' || Boolean(subentry);
  const backTo = subentry
    ? `/categoria/${category.slug}/${parentEntry.slug}`
    : `/categoria/${category.slug}`;
  const backLabel = subentry ? `Volver a ${parentEntry.title}` : `Volver a ${category.title}`;

  const breadcrumbItems = [
    { label: category.title, to: `/categoria/${category.slug}` },
    ...(subentry
      ? [
          {
            label: parentEntry.title,
            to: `/categoria/${category.slug}/${parentEntry.slug}`,
          },
          { label: subentry.title },
        ]
      : [{ label: entry.title }]),
  ];

  const isEstelares = category.slug === 'razas' && parentEntry.slug === 'estelares';

  return (
    <>
      {isEstelares && <EstelaresBackdrop />}
      <div
        className={`container page-transition ${isEstelares ? 'entry-page--estelares' : ''}`}
        style={{
          '--cat-color': entry.color || parentEntry.color || category.color,
          '--cat-glow': entry.glow || parentEntry.glow || category.glow,
        }}
      >
      <Breadcrumbs items={breadcrumbItems} />

      <Banner
        title={entry.title}
        description={entry.shortDescription}
        image={entry.banner || parentEntry.banner || category.banner}
        icon={category.icon}
        tag={
          subentry
            ? `${parentEntry.title} · ${parentEntry.subentriesTag || 'Subespecie'}`
            : entry.badge || (entry.group ? `${entry.group} · Subraza` : category.title)
        }
        variant="hero"
        HeadingTag="h1"
      />

      {entry.nonPlayable && (
        <div className="notice-banner notice-banner--nonplayable" role="note">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>
            <strong>Lore no jugable (ambientación):</strong> esta entrada forma parte del
            trasfondo del mundo y no está disponible como raza jugable.
          </span>
        </div>
      )}

      <div className="entry-toolbar">
        <Link to={backTo} className="codex-button codex-button--sm">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        {dmConnected && (
          <div className="entry-mode-switch">
            <button
              type="button"
              className={`codex-button codex-button--sm ${!isEditing ? 'codex-button--primary' : ''}`}
              onClick={() => setIsEditing(false)}
            >
              <Eye size={15} aria-hidden="true" />
              <span>Lectura</span>
            </button>
            <button
              type="button"
              className={`codex-button codex-button--sm ${isEditing ? 'codex-button--primary' : ''}`}
              onClick={() => setIsEditing(true)}
            >
              <Pencil size={15} aria-hidden="true" />
              <span>Editar</span>
            </button>
          </div>
        )}
      </div>

      {dmConnected && isEditing ? (
        <RichTextEditor
          initialHtml={contentHtml}
          onSave={handleSave}
          onReset={handleReset}
          onExport={exportCodexBackup}
          hasOverride={overrideActive}
          dmConnected={dmConnected}
          onOpenDmModal={openDmModal}
        />
      ) : entry.customView === 'economy' ? (
        <EconomyView />
      ) : entry.customView === 'timeline' ? (
        <TimelineView />
      ) : category.slug === 'clases' && !subentry ? (
        <ClassDetailView
          entry={entry}
          contentHtml={contentHtml}
          dmConnected={dmConnected}
          onOpenDmModal={openDmModal}
        />
      ) : (
        <>
          {useSplitLayout ? (
            <article className="content-section class-split-card">
              <div className="class-split-text codex-prose">
                {contentHtml && contentHtml.trim() && contentHtml.trim() !== '<p></p>' ? (
                  <LoreRichHtml
                    html={contentHtml.replace(/<p>\s*<img[^>]*>\s*<\/p>/gi, '')}
                    className=""
                    currentSlug={entry.slug}
                  />
                ) : (
                  <div className="pending-placeholder">
                    <span>
                    {dmConnected
                      ? 'Esta entrada está vacía. Pulsa «Editar» para añadir contenido.'
                      : 'Esta entrada aún está en preparación.'}
                  </span>
                  </div>
                )}
              </div>

              {(entry.image || entry.banner) && (
                <figure className="class-split-media">
                  <img
                    src={entry.image || entry.banner}
                    alt={entry.title}
                    className="class-split-img"
                  />
                </figure>
              )}
            </article>
          ) : (
            <article className="content-section codex-prose-wrap">
              {contentHtml && contentHtml.trim() && contentHtml.trim() !== '<p></p>' ? (
                <LoreRichHtml
                  html={contentHtml}
                  className="codex-prose"
                  currentSlug={entry.slug}
                />
              ) : (
                <div className="pending-placeholder">
                  <span>
                    {dmConnected
                      ? 'Esta entrada está vacía. Pulsa «Editar» para añadir contenido.'
                      : 'Esta entrada aún está en preparación.'}
                  </span>
                </div>
              )}
            </article>
          )}

          {/* Banners verticales autocontenidos de subrazas (sin página aparte, p. ej. Estelares) */}
          {!subentry && parentEntry.subraceBanners && parentEntry.subraceBanners.length > 0 && (
            <section className="subclasses-section" aria-label="Subrazas">
              <div className="codex-divider" aria-hidden="true">
                <span className="codex-divider-gem" />
              </div>
              <div className="section-header-bar section-header-bar--centered">
                <h2 className="section-heading category-subgroup-title">
                  {parentEntry.subraceBannersTitle || 'Subrazas'}
                </h2>
              </div>
              <div className="subrace-banners-grid">
                {parentEntry.subraceBanners.map((sub) => (
                  <article
                    key={sub.slug}
                    className={`subrace-banner ${sub.theme ? `subrace-banner--${sub.theme}` : ''}`}
                    style={{
                      '--bm-color': sub.color,
                      '--bm-glow': sub.glow,
                      '--bm-tint': sub.tint,
                    }}
                  >
                    <div className="subrace-banner-inner">
                      <div className="subrace-banner-sky" aria-hidden="true" />
                      {sub.banner && (
                        <div
                          className="subrace-banner-bg"
                          style={{ backgroundImage: `url(${sub.banner})` }}
                          aria-hidden="true"
                        />
                      )}
                      <div className="subrace-banner-tint" aria-hidden="true" />
                      <div className="subrace-banner-vignette" aria-hidden="true" />
                      <div className="bookmark-sheen" aria-hidden="true" />
                      <div className="subrace-banner-frame" aria-hidden="true" />
                      <div className="subrace-banner-top-gem" aria-hidden="true" />

                      <div className="subrace-banner-content">
                        {sub.badge && <span className="subrace-banner-badge">{sub.badge}</span>}
                        <h3 className="subrace-banner-title">{sub.title}</h3>
                        <div className="bookmark-ornament" aria-hidden="true">
                          <span className="bookmark-ornament-line" />
                          <span className="bookmark-ornament-diamond" />
                          <span className="bookmark-ornament-line" />
                        </div>

                        {sub.stats && sub.stats.length > 0 && (
                          <dl className="subrace-banner-stats">
                            {sub.stats.map((st) => (
                              <div key={st.label} className="subrace-stat-pill">
                                <dt>{st.label}</dt>
                                <dd>{st.value}</dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {sub.description && (
                          <p className="subrace-banner-desc">{sub.description}</p>
                        )}

                        {sub.traits && sub.traits.length > 0 && (
                          <ul className="subrace-banner-traits">
                            {sub.traits.map((trait) => (
                              <li key={trait.name} className="subrace-trait-item">
                                <strong className="subrace-trait-name">{trait.name}:</strong>{' '}
                                <span>{trait.text}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Banners verticales clickables de subespecies / elementos (p. ej. Semi-Bestias, Aspectos) */}
          {!subentry && parentEntry.subentries && parentEntry.subentries.length > 0 && (
            <section
              className="subclasses-section"
              aria-label={parentEntry.subentriesTitle || 'Subespecies'}
            >
              <div className="codex-divider" aria-hidden="true">
                <span className="codex-divider-gem" />
              </div>
              <div className="section-header-bar section-header-bar--centered">
                <h2 className="section-heading category-subgroup-title">
                  {parentEntry.subentriesTitle || 'Subespecies'}
                </h2>
              </div>
              <div
                className={`bookmarks-grid ${
                  parentEntry.subentriesLayout === 'compact-vertical'
                    ? 'bookmarks-grid--elements-compact'
                    : 'bookmarks-grid--subentries-row'
                }`}
              >
                {parentEntry.subentries.map((sub) => (
                  <BookmarkBanner
                    key={sub.slug}
                    variant="entry"
                    to={`/categoria/${category.slug}/${parentEntry.slug}/${sub.slug}`}
                    title={sub.title}
                    badge={sub.badge}
                    image={sub.banner}
                    color={sub.color}
                    glow={sub.glow}
                    tint={sub.tint}
                    className={
                      parentEntry.subentriesLayout === 'compact-vertical'
                        ? `bookmark-banner--el-${sub.slug}`
                        : ''
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {/* Columnas verticales de subclases (Clases) */}
          {!subentry && entry.subclasses && entry.subclasses.length > 0 && (
            <section className="subclasses-section" aria-label="Subclases">
              <div className="codex-divider" aria-hidden="true">
                <span className="codex-divider-gem" />
              </div>
              <div className="section-header-bar">
                <h2 className="section-heading category-subgroup-title">Subclases</h2>
                <span className="section-count">
                  {entry.subclasses.length}{' '}
                  {entry.subclasses.length === 1 ? 'subclase' : 'subclases'}
                </span>
              </div>
              <div className="subclasses-grid">
                {entry.subclasses.map((sub) => (
                  <article
                    key={sub.name}
                    className="subclass-card"
                    style={{
                      '--sub-color': sub.color,
                      '--sub-glow': sub.glow,
                    }}
                  >
                    <header className="subclass-card-header">
                      <SubclassRune name={sub.name} size={30} />
                      <h3 className="subclass-card-title">{sub.name}</h3>
                    </header>
                    <div className="subclass-card-divider" aria-hidden="true" />
                    <div
                      className="codex-prose subclass-card-body"
                      dangerouslySetInnerHTML={{ __html: sub.html }}
                    />
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      </div>
    </>
  );
}
