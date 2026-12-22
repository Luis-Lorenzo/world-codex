import React, { useMemo, useState } from 'react';
import {
  Mail,
  ArrowBigUp,
  ArrowBigDown,
  MessageSquare,
  Send,
  Flame,
  Clock,
  Search,
  Trash2,
  User,
  ArrowLeft,
  Plus,
} from 'lucide-react';
import {
  SUGGESTION_TAGS,
  loadSuggestions,
  saveSuggestions,
  loadVotes,
  saveVotes,
  loadSavedAuthor,
  saveAuthor,
  formatRelativeTime,
} from '../data/suggestionsStore';
import { Breadcrumbs } from '../components/Breadcrumbs';
import '../styles/suggestions.css';

const POST_TYPES = SUGGESTION_TAGS.filter((t) => t.id !== 'todas');
const TAG_MAP = Object.fromEntries(SUGGESTION_TAGS.map((t) => [t.id, t]));

export function SuggestionBoxPage() {
  const [suggestions, setSuggestions] = useState(() => loadSuggestions());
  const [votes, setVotes] = useState(() => loadVotes());
  const [author, setAuthor] = useState(() => loadSavedAuthor());

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tag, setTag] = useState('idea');

  const [selectedId, setSelectedId] = useState(null);
  const [commentText, setCommentText] = useState('');

  const [sortBy, setSortBy] = useState('top'); // 'top' | 'new'
  const [filterTag, setFilterTag] = useState('todas');
  const [search, setSearch] = useState('');

  const activeType = TAG_MAP[tag] || POST_TYPES[0];
  const selectedPost = suggestions.find((s) => s.id === selectedId) || null;

  const persistSuggestions = (next) => {
    setSuggestions(next);
    saveSuggestions(next);
  };

  const persistVotes = (next) => {
    setVotes(next);
    saveVotes(next);
  };

  const handleAuthorChange = (val) => {
    setAuthor(val);
    saveAuthor(val);
  };

  const handleCreateSuggestion = (e) => {
    e.preventDefault();
    const cleanAuthor = author.trim() || 'Anónimo';
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle || !cleanBody) return;

    const newItem = {
      id: `sug-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author: cleanAuthor,
      tag,
      title: cleanTitle,
      body: cleanBody,
      createdAt: Date.now(),
      votes: 1,
      comments: [],
    };

    persistSuggestions([newItem, ...suggestions]);
    persistVotes({ ...votes, [newItem.id]: 1 });
    setTitle('');
    setBody('');
    setSelectedId(newItem.id);
  };

  const handleVotePost = (e, postId, dir) => {
    e.stopPropagation();
    const current = votes[postId] || 0;
    const nextDir = current === dir ? 0 : dir;
    const delta = nextDir - current;

    persistVotes({ ...votes, [postId]: nextDir });
    persistSuggestions(
      suggestions.map((s) =>
        s.id === postId ? { ...s, votes: s.votes + delta } : s
      )
    );
  };

  const handleVoteComment = (postId, commentId) => {
    const voteKey = `com:${commentId}`;
    const current = votes[voteKey] || 0;
    const nextDir = current === 1 ? 0 : 1;
    const delta = nextDir - current;

    persistVotes({ ...votes, [voteKey]: nextDir });
    persistSuggestions(
      suggestions.map((s) =>
        s.id === postId
          ? {
              ...s,
              comments: s.comments.map((c) =>
                c.id === commentId ? { ...c, votes: (c.votes || 0) + delta } : c
              ),
            }
          : s
      )
    );
  };

  const handleAddComment = (e, postId) => {
    e.preventDefault();
    const draft = commentText.trim();
    if (!draft) return;
    const cleanAuthor = author.trim() || 'Anónimo';

    const newComment = {
      id: `com-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author: cleanAuthor,
      body: draft,
      createdAt: Date.now(),
      votes: 1,
    };

    persistSuggestions(
      suggestions.map((s) =>
        s.id === postId ? { ...s, comments: [...s.comments, newComment] } : s
      )
    );
    persistVotes({ ...votes, [`com:${newComment.id}`]: 1 });
    setCommentText('');
  };

  const handleDeletePost = (postId) => {
    if (!window.confirm('¿Eliminar esta sugerencia del buzón?')) return;
    persistSuggestions(suggestions.filter((s) => s.id !== postId));
    if (selectedId === postId) setSelectedId(null);
  };

  const visibleSuggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = suggestions.filter((s) => {
      if (filterTag !== 'todas' && s.tag !== filterTag) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.body.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'new') return b.createdAt - a.createdAt;
      const diff = b.votes - a.votes;
      return diff !== 0 ? diff : b.createdAt - a.createdAt;
    });
  }, [suggestions, filterTag, search, sortBy]);

  const selectedTag = selectedPost ? TAG_MAP[selectedPost.tag] || TAG_MAP.idea : null;
  const selectedVote = selectedPost ? votes[selectedPost.id] || 0 : 0;

  return (
    <div className="sug-page page-transition">
      <Breadcrumbs items={[{ label: 'Buzón de sugerencias' }]} />

      <div className="sug-split">
        {/* PANEL PRINCIPAL IZQUIERDO: Nueva Sugerencia O Hilo Reddit seleccionado */}
        <main>
          {selectedPost ? (
            <article
              key={selectedPost.id}
              className="sug-thread-view"
              style={{
                '--post-color': selectedTag.color,
                '--post-solid': selectedTag.solid || selectedTag.color,
              }}
            >
              <div className="sug-thread-topbar">
                <button
                  type="button"
                  className="sug-back-btn"
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Nueva sugerencia</span>
                </button>

                <button
                  type="button"
                  className="sug-action-btn sug-action-btn--danger"
                  onClick={() => handleDeletePost(selectedPost.id)}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>Borrar hilo</span>
                </button>
              </div>

              <div className="sug-thread-post">
                <div className="sug-thread-votes">
                  <button
                    type="button"
                    className={`sug-vote-btn sug-vote-btn--up ${selectedVote === 1 ? 'is-voted' : ''}`}
                    onClick={(e) => handleVotePost(e, selectedPost.id, 1)}
                    title="Dar upvote"
                    aria-label="Dar upvote"
                  >
                    <ArrowBigUp size={22} fill={selectedVote === 1 ? 'currentColor' : 'none'} />
                  </button>
                  <span
                    className={`sug-vote-score ${
                      selectedPost.votes > 0
                        ? 'sug-vote-score--pos'
                        : selectedPost.votes < 0
                          ? 'sug-vote-score--neg'
                          : ''
                    }`}
                  >
                    {selectedPost.votes}
                  </span>
                  <button
                    type="button"
                    className={`sug-vote-btn sug-vote-btn--down ${selectedVote === -1 ? 'is-voted' : ''}`}
                    onClick={(e) => handleVotePost(e, selectedPost.id, -1)}
                    title="Dar downvote"
                    aria-label="Dar downvote"
                  >
                    <ArrowBigDown size={22} fill={selectedVote === -1 ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div>
                  <div className="sug-compact-meta" style={{ fontSize: '0.78rem' }}>
                    <span className="sug-tag-badge">{selectedTag.label}</span>
                    <span>
                      Publicado por <strong className="sug-author">{selectedPost.author}</strong>
                    </span>
                    <span>·</span>
                    <span>{formatRelativeTime(selectedPost.createdAt)}</span>
                  </div>
                  <h1 className="sug-thread-title">{selectedPost.title}</h1>
                  <p className="sug-thread-body">{selectedPost.body}</p>
                </div>
              </div>

              {/* Hilo de comentarios estilo Reddit */}
              <section className="sug-thread-comments" aria-label="Comentarios del hilo">
                <div className="sug-thread-comments-head">
                  <MessageSquare size={15} aria-hidden="true" />
                  <span>
                    {selectedPost.comments.length}{' '}
                    {selectedPost.comments.length === 1 ? 'Comentario' : 'Comentarios'}
                  </span>
                </div>

                <form
                  className="sug-comment-form-lg"
                  onSubmit={(e) => handleAddComment(e, selectedPost.id)}
                >
                  <div className="sug-comment-form-top">
                    <input
                      type="text"
                      className="sug-input"
                      style={{ maxWidth: '210px', padding: '0.45rem 0.75rem', fontSize: '0.84rem' }}
                      placeholder="Tu nombre"
                      value={author}
                      onChange={(e) => handleAuthorChange(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="codex-button codex-button--sm codex-button--primary"
                    >
                      <Send size={13} aria-hidden="true" />
                      <span>Comentar</span>
                    </button>
                  </div>
                  <textarea
                    className="sug-textarea"
                    style={{ minHeight: '78px', fontSize: '0.88rem' }}
                    lang="es-ES"
                    spellCheck
                    placeholder="Escribe una respuesta en el hilo..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                  />
                </form>

                {selectedPost.comments.length === 0 ? (
                  <div className="sug-empty-col">
                    Nadie ha comentado todavía. ¡Sé el primero en responder!
                  </div>
                ) : (
                  selectedPost.comments.map((com) => {
                    const comVoted = votes[`com:${com.id}`] === 1;
                    return (
                      <div key={com.id} className="sug-comment-item">
                        <div className="sug-comment-content">
                          <div className="sug-comment-head">
                            <strong className="sug-author">{com.author}</strong>
                            <span>·</span>
                            <span>{formatRelativeTime(com.createdAt)}</span>
                          </div>
                          <p className="sug-comment-text">{com.body}</p>
                        </div>
                        <button
                          type="button"
                          className={`sug-comment-vote ${comVoted ? 'is-voted' : ''}`}
                          onClick={() => handleVoteComment(selectedPost.id, com.id)}
                          title="Dar like / upvote al comentario"
                        >
                          <ArrowBigUp size={15} fill={comVoted ? 'currentColor' : 'none'} />
                          <span>{com.votes || 0}</span>
                        </button>
                      </div>
                    );
                  })
                )}
              </section>
            </article>
          ) : (
            <form
              className="sug-composer-hero"
              style={{
                '--composer-color': activeType.color,
                '--composer-solid': activeType.solid,
              }}
              onSubmit={handleCreateSuggestion}
            >
              <div className="sug-composer-head">
                <h1 className="sug-composer-title">
                  <Mail size={22} aria-hidden="true" />
                  <span>Nueva Sugerencia</span>
                </h1>

                <div className="sug-type-pills" role="group" aria-label="Tipo de sugerencia">
                  {POST_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      style={{ '--pill-color': t.color }}
                      className={`sug-type-pill ${tag === t.id ? 'sug-type-pill--active' : ''}`}
                      onClick={() => setTag(t.id)}
                      aria-pressed={tag === t.id}
                    >
                      <span className="sug-type-dot" aria-hidden="true" />
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sug-composer-row">
                <div className="sug-field">
                  <label htmlFor="sug-author" className="sug-label">
                    <User size={11} style={{ verticalAlign: '-1px', marginRight: '4px' }} aria-hidden="true" />
                    Tu nombre
                  </label>
                  <input
                    id="sug-author"
                    type="text"
                    className="sug-input"
                    placeholder="Ej. Luis, Luciel..."
                    value={author}
                    onChange={(e) => handleAuthorChange(e.target.value)}
                    required
                  />
                </div>

                <div className="sug-field">
                  <label htmlFor="sug-title" className="sug-label">
                    Título
                  </label>
                  <input
                    id="sug-title"
                    type="text"
                    className="sug-input"
                    placeholder="Resume tu idea, fix o aportación..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="sug-field">
                <label htmlFor="sug-body" className="sug-label">
                  Descripción
                </label>
                <textarea
                  id="sug-body"
                  className="sug-textarea"
                  lang="es-ES"
                  spellCheck
                  placeholder="Desarrolla tu propuesta, fallo a corregir o aportación al lore y sistema..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                />
              </div>

              <div className="sug-composer-footer">
                <button type="submit" className="sug-submit-btn">
                  <Send size={15} aria-hidden="true" />
                  <span>Publicar {activeType.label}</span>
                </button>
              </div>
            </form>
          )}
        </main>

        {/* COLUMNA DERECHA FINA: Feed de sugerencias compactas */}
        <aside className="sug-sidebar" aria-label="Listado de sugerencias">
          <div className="sug-sidebar-controls">
            <div className="sug-sidebar-top">
              <h2 className="sug-sidebar-heading">
                Sugerencias ({visibleSuggestions.length})
              </h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {selectedPost && (
                  <button
                    type="button"
                    className="sug-sort-btn sug-sort-btn--active"
                    onClick={() => setSelectedId(null)}
                    title="Escribir nueva sugerencia"
                  >
                    <Plus size={12} aria-hidden="true" />
                    <span>Nueva</span>
                  </button>
                )}
                <div className="sug-sort-group" role="group" aria-label="Ordenar">
                  <button
                    type="button"
                    className={`sug-sort-btn ${sortBy === 'top' ? 'sug-sort-btn--active' : ''}`}
                    onClick={() => setSortBy('top')}
                  >
                    <Flame size={11} aria-hidden="true" />
                    <span>Top</span>
                  </button>
                  <button
                    type="button"
                    className={`sug-sort-btn ${sortBy === 'new' ? 'sug-sort-btn--active' : ''}`}
                    onClick={() => setSortBy('new')}
                  >
                    <Clock size={11} aria-hidden="true" />
                    <span>Nuevas</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="sug-tags-row" role="group" aria-label="Filtrar por tag">
              {SUGGESTION_TAGS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  style={{ '--tag-color': t.color }}
                  className={`sug-tag-filter ${filterTag === t.id ? 'sug-tag-filter--active' : ''}`}
                  onClick={() => setFilterTag(t.id)}
                >
                  {t.id !== 'todas' && <span className="sug-type-dot" aria-hidden="true" />}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="sug-search-wrap">
              <Search size={13} className="sug-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="sug-search-input"
                placeholder="Buscar en el buzón..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="sug-compact-list">
            {visibleSuggestions.length === 0 ? (
              <div className="sug-empty-col">
                {suggestions.length === 0
                  ? 'Todavía no hay sugerencias. Escribe la primera a la izquierda.'
                  : 'Ninguna sugerencia coincide con este filtro.'}
              </div>
            ) : (
              visibleSuggestions.map((post) => {
                const userVote = votes[post.id] || 0;
                const tagObj = TAG_MAP[post.tag] || TAG_MAP.idea;
                const isSelected = post.id === selectedId;

                return (
                  <article
                    key={post.id}
                    role="button"
                    tabIndex={0}
                    className={`sug-compact-card ${isSelected ? 'sug-compact-card--active' : ''}`}
                    style={{
                      '--post-color': tagObj.color,
                      '--post-solid': tagObj.solid || tagObj.color,
                    }}
                    onClick={() => setSelectedId(post.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(post.id);
                      }
                    }}
                  >
                    <div
                      className="sug-compact-rail"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className={`sug-vote-btn sug-vote-btn--up ${userVote === 1 ? 'is-voted' : ''}`}
                        onClick={(e) => handleVotePost(e, post.id, 1)}
                        title="Upvote"
                        aria-label="Dar upvote"
                      >
                        <ArrowBigUp size={18} fill={userVote === 1 ? 'currentColor' : 'none'} />
                      </button>
                      <span
                        className={`sug-vote-score ${
                          post.votes > 0
                            ? 'sug-vote-score--pos'
                            : post.votes < 0
                              ? 'sug-vote-score--neg'
                              : ''
                        }`}
                      >
                        {post.votes}
                      </span>
                      <button
                        type="button"
                        className={`sug-vote-btn sug-vote-btn--down ${userVote === -1 ? 'is-voted' : ''}`}
                        onClick={(e) => handleVotePost(e, post.id, -1)}
                        title="Downvote"
                        aria-label="Dar downvote"
                      >
                        <ArrowBigDown size={18} fill={userVote === -1 ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="sug-compact-body">
                      <div className="sug-compact-meta">
                        <span className="sug-tag-badge">{tagObj.label}</span>
                        <span className="sug-author">{post.author}</span>
                        <span>· {formatRelativeTime(post.createdAt)}</span>
                      </div>
                      <h3 className="sug-compact-title">{post.title}</h3>
                      <p className="sug-compact-snippet">{post.body}</p>
                      <div className="sug-compact-foot">
                        <span className="sug-compact-comments">
                          <MessageSquare size={12} aria-hidden="true" />
                          <span>{post.comments.length}</span>
                        </span>
                        <span className="sug-compact-open">
                          {isSelected ? 'Abierto' : 'Abrir hilo →'}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
