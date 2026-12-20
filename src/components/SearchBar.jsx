import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export function SearchBar({
  initialQuery = '',
  placeholder = 'Buscar en el códice...',
  size = 'default',
  onSearch,
}) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      return;
    }
    if (trimmed) {
      navigate(`/buscar?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/buscar');
    }
  };

  return (
    <form
      className={`search-bar ${size === 'large' ? 'search-bar--large' : ''}`}
      onSubmit={handleSubmit}
      role="search"
      aria-label="Buscar en World Codex"
    >
      <Search size={size === 'large' ? 18 : 15} className="search-icon" aria-hidden="true" />
      <input
        type="search"
        className="search-input"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          if (onSearch) onSearch(e.target.value);
        }}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </form>
  );
}
