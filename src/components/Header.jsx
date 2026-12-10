import React, { useEffect, useRef, useState } from 'react';
import { Github, Menu, Search, Sun, X, Check, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';
import { searchAlgorithms } from '../algorithms/index.js';

function getConfiguredGitHubUrl() {
  const raw = import.meta.env.VITE_GITHUB_URL;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

export function Header({
  onSelectAlgorithmFromSearch,
  onToggleMobileNav,
  mobileNavOpen,
  highContrast,
  onToggleHighContrast,
  reducedMotion,
  onToggleReducedMotion,
  onNavigateHome,
}) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [githubNoticeOpen, setGithubNoticeOpen] = useState(false);

  const searchWrapRef = useRef(null);
  const prefsWrapRef = useRef(null);
  const githubWrapRef = useRef(null);

  const githubUrl = getConfiguredGitHubUrl();
  const trimmedQuery = query.trim();
  const results = searchAlgorithms(trimmedQuery);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
      if (prefsWrapRef.current && !prefsWrapRef.current.contains(event.target)) {
        setPrefsOpen(false);
      }
      if (githubWrapRef.current && !githubWrapRef.current.contains(event.target)) {
        setGithubNoticeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleChooseAlgorithm = (algoId) => {
    onSelectAlgorithmFromSearch(algoId);
    setSearchOpen(false);
    setQuery('');
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Escape') {
      setSearchOpen(false);
    } else if (event.key === 'Enter' && trimmedQuery.length > 0 && results.length > 0) {
      event.preventDefault();
      handleChooseAlgorithm(results[0].id);
    }
  };

  return (
    <header className="app-header">
      <div className="header-brand-group">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleMobileNav}
          aria-expanded={mobileNavOpen}
          aria-controls="algomotion-sidebar"
          aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <button
          type="button"
          className="brand-home-trigger"
          onClick={onNavigateHome}
          aria-label="AlgoMotion home"
        >
          <BrandLogo size={36} />
          <span className="brand-title">AlgoMotion</span>
        </button>

        <span className="brand-divider" aria-hidden="true" />
        <p className="brand-subtitle">
          Interactive Data Structures &amp; Algorithms Visualizer
        </p>
      </div>

      <div className="header-actions-group">
        {/* Functional Algorithm Search */}
        <div className="header-search-wrapper" ref={searchWrapRef}>
          <div className="header-search-box">
            <Search size={16} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search algorithms, concepts..."
              aria-label="Search algorithms"
              data-testid="algorithm-search-input"
              className="header-search-input"
            />
            {query.length > 0 && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {searchOpen && trimmedQuery.length > 0 && (
            <div
              className="search-results-popover"
              role="region"
              aria-label="Algorithm search results"
              data-testid="search-results-popover"
            >
              {results.length > 0 ? (
                <ul className="search-results-list">
                  {results.map((algo) => (
                    <li key={algo.id}>
                      <button
                        type="button"
                        className="search-result-item"
                        onClick={() => handleChooseAlgorithm(algo.id)}
                        data-testid={`search-result-${algo.id}`}
                      >
                        <div className="search-result-top">
                          <span className="search-result-name">{algo.name}</span>
                          <span className="search-result-badge">
                            Best {algo.complexity.best} · Space {algo.complexity.space}
                          </span>
                        </div>
                        <span className="search-result-tagline">{algo.tagline}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="search-no-results" data-testid="search-no-results">
                  <p className="no-results-title">No matching algorithms for &ldquo;{trimmedQuery}&rdquo;</p>
                  <p className="no-results-hint">
                    Available in v0.1.0: Bubble Sort, Selection Sort, and Insertion Sort.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Functional Display Preferences Control */}
        <div className="header-popover-anchor" ref={prefsWrapRef}>
          <button
            type="button"
            className={`display-prefs-btn ${highContrast || reducedMotion ? 'is-customized' : ''}`}
            onClick={() => setPrefsOpen((prev) => !prev)}
            aria-expanded={prefsOpen}
            aria-label="Appearance and display preferences"
            data-testid="display-prefs-btn"
            title="Display preferences"
          >
            <Sun size={18} />
          </button>

          {prefsOpen && (
            <div
              className="header-dropdown-card"
              role="dialog"
              aria-label="Display preferences"
              data-testid="display-prefs-popover"
            >
              <div className="dropdown-card-header">
                <Sparkles size={15} />
                <span>Display Preferences</span>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                className="pref-toggle-row"
                onClick={onToggleHighContrast}
                data-testid="toggle-high-contrast"
              >
                <div>
                  <span className="pref-label">High-Contrast Palette</span>
                  <span className="pref-desc">Crisp borders &amp; distinct bar markers</span>
                </div>
                <span className={`pref-check-pill ${highContrast ? 'on' : ''}`}>
                  {highContrast ? <Check size={13} /> : 'Off'}
                </span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                className="pref-toggle-row"
                onClick={onToggleReducedMotion}
                data-testid="toggle-reduced-motion"
              >
                <div>
                  <span className="pref-label">Reduced Motion</span>
                  <span className="pref-desc">Instant bar transitions without bounce</span>
                </div>
                <span className={`pref-check-pill ${reducedMotion ? 'on' : ''}`}>
                  {reducedMotion ? <Check size={13} /> : 'Off'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Honest GitHub Action: External Link ONLY if VITE_GITHUB_URL is configured */}
        <div className="header-popover-anchor" ref={githubWrapRef}>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="github-pill-btn"
              data-testid="github-link"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          ) : (
            <>
              <button
                type="button"
                className="github-pill-btn is-unconfigured"
                onClick={() => setGithubNoticeOpen((prev) => !prev)}
                aria-expanded={githubNoticeOpen}
                data-testid="github-status-btn"
                title="Repository URL not yet configured"
              >
                <Github size={16} />
                <span>GitHub</span>
              </button>
              {githubNoticeOpen && (
                <div className="header-dropdown-card github-notice-card" role="status">
                  <p className="github-notice-title">Local MVP Build (v0.1.0)</p>
                  <p className="github-notice-body">
                    No repository URL is configured yet. Set <code>VITE_GITHUB_URL</code> when
                    deploying to activate a live GitHub link.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
