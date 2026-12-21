import React from 'react';
import { Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data';
import { BookmarkBanner } from '../components/BookmarkBanner';

export function HomePage() {
  return (
    <div className="container page-transition">
      <section className="home-hero home-hero--bookmarks">
        <div className="hero-eyebrow">
          <Sparkles size={12} aria-hidden="true" />
          <span>Enciclopedia de Universo de Rol</span>
        </div>
        <h1 className="hero-title">World Codex</h1>
      </section>

      <section className="bookmarks-section" aria-label="Secciones principales">
        <div className="bookmarks-grid">
          {CATEGORIES.map((category) => (
            <BookmarkBanner key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
