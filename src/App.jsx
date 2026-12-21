import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { EntryPage } from './pages/EntryPage';
import { SearchPage } from './pages/SearchPage';
import { SuggestionBoxPage } from './pages/SuggestionBoxPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categoria/:categorySlug" element={<CategoryPage />} />
          <Route path="/categoria/:categorySlug/:entrySlug" element={<EntryPage />} />
          <Route path="/categoria/:categorySlug/:entrySlug/:subSlug" element={<EntryPage />} />
          <Route path="/buscar" element={<SearchPage />} />
          <Route path="/buzon" element={<SuggestionBoxPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
