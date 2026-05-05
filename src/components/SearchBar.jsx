import { useState, useEffect, useRef } from 'react';
import { IconGitHub, IconArrow, IconClose } from '../icons.jsx';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  autoFocus = false,
  compact = false,
  busy = false,
}) {
  const [focused, setFocused] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (autoFocus && ref.current) ref.current.focus();
  }, [autoFocus]);

  return (
    <div className="search-shell">
      <form
        className={'search' + (focused ? ' is-focused' : '')}
        onSubmit={(e) => { e.preventDefault(); if (value.trim()) onSubmit?.(); }}
      >
        <span className="gh-icon"><IconGitHub size={20} /></span>
        <span className="at">@</span>
        <input
          ref={ref}
          type="text"
          spellCheck="false"
          autoComplete="off"
          autoCapitalize="off"
          placeholder={compact ? 'search another username…' : 'username'}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/^@/, ''))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {value && !busy && (
          <button type="button" className="clear-btn" onClick={onClear} aria-label="Clear">
            <IconClose size={16} />
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={!value.trim() || busy}>
          {busy ? <span className="spinner" /> : <IconArrow size={16} />}
          {busy ? 'Loading' : 'Generate'}
        </button>
      </form>
    </div>
  );
}
