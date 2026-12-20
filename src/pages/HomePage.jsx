import React from 'react';
import { Sparkles } from 'lucide-react';
import { CATEGORIES, getEntriesByCategory } from '../data';
import { Banner } from '../components/Banner';
import { SearchBar } from '../components/SearchBar';

export function HomePage() {
  return (
    <div className="container page-transition">
      <section className="home-hero">
        <div className="hero-eyebrow">
          <Sparkles size={12} aria-hidden="true" />
          <span>Enciclopedia de Universo de Rol</span>
        </div>
        <h1 className="hero-title">World Codex</h1>
        <p className="hero-subtitle">
          Códice digital para organizar, preservar y explorar el lore, las culturas, los
          territorios y las leyendas de tu mundo de fantasía.
        </p>

        <div className="hero-search-wrap">
          <SearchBar
            size="large"
            placeholder="Buscar categorías, razas, territorios o futuras entradas..."
          />
        </div>
      </section>

      <div className="codex-divider" aria-hidden="true">
        <span className="codex-divider-gem" />
      </div>

      <section aria-label="Categorías principales del códice">
        <div className="section-header-bar">
          <h2 className="section-heading">Categorías del Códice</h2>
          <span className="section-count">{CATEGORIES.length} apartados principales</span>
        </div>

        <div className="banners-stack">
          {CATEGORIES.map((category) => {
            const count = getEntriesByCategory(category.slug).length;
            const entryText =
              count === 0
                ? 'Sin entradas aún'
                : count === 1
                  ? '1 plantilla disponible'
                  : `${count} entradas`;

            return (
              <Banner
                key={category.slug}
                title={category.title}
                description={category.description}
                image={category.banner}
                to={`/categoria/${category.slug}`}
                icon={category.icon}
                tag={entryText}
                indicatorLabel="Abrir categoría"
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
