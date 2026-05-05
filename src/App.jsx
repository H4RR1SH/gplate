import { useState, useRef, useCallback } from 'react';
import { fetchGitHubUser, loadToken } from './api.js';
import { IconRefresh, IconCopy, IconExternalLink } from './icons.jsx';
import SearchBar    from './components/SearchBar.jsx';
import Examples     from './components/Examples.jsx';
import ProfileCard  from './components/ProfileCard.jsx';
import SkeletonCard from './components/SkeletonCard.jsx';
import ErrorCard    from './components/ErrorCard.jsx';
import Toast        from './components/Toast.jsx';

export default function App() {
  const [appState, setAppState]       = useState('idle');   // idle | loading | success | error
  const [query, setQuery]             = useState('');
  const [submitted, setSubmitted]     = useState('');
  const [user, setUser]               = useState(null);
  const [error, setError]             = useState(null);
  const [toast, setToast]             = useState({ show: false, msg: '' });
  const token = loadToken();

  const timerRef = useRef(null);

  const showToast = (msg) => {
    setToast({ show: true, msg });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2400);
  };

  const submit = useCallback(async (raw) => {
    const v = (raw ?? query).trim().replace(/^@/, '');
    if (!v) return;
    setQuery(v);
    setSubmitted(v);
    setUser(null);
    setError(null);
    setAppState('loading');

    try {
      const data = await fetchGitHubUser(v, token);
      setUser(data);
      setAppState('success');
    } catch (err) {
      setError(err?.type ? err : { type: 'network' });
      setAppState('error');
    }
  }, [query, token]);

  const reset = () => {
    setQuery('');
    setSubmitted('');
    setUser(null);
    setError(null);
    setAppState('idle');
  };

  const copyLink = () => {
    navigator.clipboard
      .writeText(user.profileUrl)
      .then(() => showToast('Copied github.com/' + user.handle));
  };

  return (
    <>
      <div className="app-bg" />

      <div className="app">
        <header className="topbar">
          <a className="brand" href="#" onClick={(e) => { e.preventDefault(); reset(); }}>
            <span className="dot" />
            <span><b>gplate</b></span>
          </a>
          <div className="spacer" />
          <div className="topbar-actions">
          </div>
        </header>

        <main className="stage">
          {appState === 'idle' ? (
            <section className="hero">
              <h1>
                GitHub profiles,<br />
                <span className="accent">card-ready.</span>
              </h1>
              <p className="lede">
                Enter any GitHub username and get a clean profile card in seconds.
              </p>
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={() => submit()}
                onClear={reset}
                autoFocus
              />
              <Examples onPick={(u) => submit(u)} />
            </section>
          ) : (
            <>
              <div className="search-top">
                <SearchBar
                  value={query}
                  onChange={setQuery}
                  onSubmit={() => submit()}
                  onClear={reset}
                  compact
                  busy={appState === 'loading'}
                />
              </div>

              {appState === 'loading' && <SkeletonCard handle={submitted} />}
              {appState === 'success' && user && <ProfileCard user={user} />}
              {appState === 'error' && (
                <ErrorCard
                  handle={submitted}
                  error={error}
                  onRetry={reset}
                  onSettings={() => setShowSettings(true)}
                />
              )}

              {appState === 'success' && (
                <div className="actions fade-in">
                  <button className="btn btn-primary" onClick={copyLink}>
                    <IconCopy size={15} /> Copy Profile URL
                  </button>
                  <a
                    className="btn btn-ghost"
                    href={user.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconExternalLink size={15} /> Open on GitHub
                  </a>
                  <button className="btn btn-ghost" onClick={reset}>
                    <IconRefresh size={15} /> Search Again
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <Toast show={toast.show} message={toast.msg} />
    </>
  );
}
