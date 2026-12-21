import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

const VALID_THEMES = new Set(['sistema', 'mundo', 'clases', 'razas']);

export function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const match = pathname.match(/^\/categoria\/([^/]+)/);
    const slug = match ? match[1] : null;
    if (slug && VALID_THEMES.has(slug)) {
      document.body.dataset.theme = slug;
    } else {
      delete document.body.dataset.theme;
    }

    return () => {
      delete document.body.dataset.theme;
    };
  }, [pathname]);

  return (
    <>
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </>
  );
}
